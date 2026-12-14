var gulp = require("gulp");
//var browserSync = require('browser-sync');
var webpackConfig = require("./webpack.config.js");
var webpack = require('webpack');
var gulpWebpack = require('gulp-webpack');
var elasticlunr = require('elasticlunr');
var glob = require('glob');
var fs = require('fs');
var path = require('path');
var packageJson = require('./package.json');
var configRegex = /\[(.*)\]/;
var shelljs = require('shelljs');
var runSequence = require('gulp4-run-sequence');

function extend(copied, first, second, deep) {
    var result = copied || {};
    var length = arguments.length;
    if (deep) {
        length = length - 1;
    }
    var _loop_1 = function (i) {
        if (!arguments_1[i]) {
            return 'continue';
        }
        var obj1 = arguments_1[i];
        Object.keys(obj1).forEach(function (key) {
            var src = result[key];
            var copy = obj1[key];
            var clone;
            if (deep && isObject(copy)) {
                clone = isObject(src) ? src : {};
                result[key] = extend({}, clone, copy, true);
            }
            else {
                result[key] = copy;
            }
        });
    };
    var arguments_1 = arguments;
    for (var i = 1; i < length; i++) {
        _loop_1(i);
    }
    return result;
}
function isObject(obj) {
    var objCon = {};
    return (!isNullOrUndefined(obj) && obj.constructor === objCon.constructor);
}

 function isNullOrUndefined(value) {
    return value === undefined || value === null;
}

gulp.task('scripts', gulp.series(function (done) {
    var ts = require('gulp-typescript');
    var tsProject = ts.createProject('tsconfig.json', { typescript: require('typescript') });

    var tsResult = gulp.src(['./**/*.ts', './**/*.tsx', '!./node_modules/**/*.ts', '!./node_modules/**/*.tsx','!./samples/**/*.tsx'], { base: '.' })
        .pipe(tsProject());
    tsResult.js.pipe(gulp.dest('./'))
        .on('end', function () {
            done();
        });
}));
gulp.task('copy-cldr', gulp.series(function () {
    var base = './node_modules/@syncfusion/ej2-cldr-data/';
    return gulp.src([base + 'supplemental/currencyData.json', base + 'supplemental/numberingSystems.json',
        base + 'main/en/all.json', base + 'main/de/all.json', base + 'main/ar/all.json',
        base + 'main/fr-CH/all.json', base + 'main/zh/all.json'], { base: base })
        .pipe(gulp.dest('./src/common/cldr-data/'));
}));
gulp.task('create-locale', gulp.series(function (done) {
    var localeJson = glob.sync('./src/**/locale.json', { silent: true });
    if(localeJson.length) {
       // baseUtil;
    var obj = {};
    for (var i = 0; i < localeJson.length; i++) {
        var compentLocale = JSON.parse(fs.readFileSync(localeJson[i]));
        obj = extend({},obj,compentLocale,true);
    }
    fs.writeFileSync('./src/common/locale-string.ts', 'export let Locale: Object='+JSON.stringify(obj)+';');
} else {
    fs.writeFileSync('./src/common/locale-string.ts', 'export let Locale: Object={};');
}
done();
}));

gulp.task('serve', gulp.series(function () {
    shelljs.exec('node --max-old-space-size=8192 node_modules/gulp/bin/gulp serve-max', { silent: false });
}));

/**
 * Compile styles
 */
gulp.task('styles', gulp.series(function () {
    var sass = require('gulp-sass')(require('sass'));
    return gulp.src(['./**/*.scss', '!./node_modules/**/*.scss'], { base: './' })
        .pipe(sass({
            outputStyle: 'expanded',
            includePaths: './node_modules/@syncfusion/'
        }))
        .pipe(gulp.dest('.'));
}));

gulp.task('generate-router', gulp.series(function (done) {
    var imports = '';
    var compRoutes = '';
    var allconfig = '';
    var categories = '{';
    var defaultComponent = '';
    var files = glob.sync('./src/**/config.tsx');
    elasticlunr.clearStopWords();
    var instance = elasticlunr(function () {
        this.addField('component');
        this.addField('name');
        this.setRef('uid');
    });
    var uid = 0;
    for (var file of files) {
        var routeconfig = '';
        var localimports = '';
        var routes = ''
        var path = file.slice(0, file.lastIndexOf('/'));
        var compName = path.slice(path.lastIndexOf('/') + 1);
        var componentName = compName.replace(/-/g, '');
        defaultComponent = defaultComponent || compName;
        var curfile = JSON.stringify(fs.readFileSync(file, 'utf8'));
        var trimmedFile = curfile.replace(/\\n|\\r/g, '');
        routeconfig = trimmedFile.match(configRegex)[1];
        routeconfig = "{\"value\":[" + routeconfig + "]}";
        routeconfig = routeconfig.replace(/'/g, '"');
        var configCollection = JSON.parse(routeconfig).value;
        var category = {};
        for (var configs of configCollection) {
            var isExists = fs.existsSync(path + "/" + configs.path.split('/')[1] + '-functional.tsx');
            // Based on the gulp arguments demo samples run with functional or class snippet.
            // `gulp serve` - Loads the functional component samples preview for React. If demo having functional component samples then SB run with functional snippet otherwise run with class snippet.
            // `gulp serve --class` - Loads the class component samples preview for React.
            if (process.argv[3] == '--class' || !isExists) {
                localimports += 'import { ' + configs.component + ' } from \'./' + configs.path.split('/')[1] + '\';\n';
            } else if (isExists) {
                localimports += 'import ' + configs.component + ' from \'./' + configs.path.split('/')[1] + '-functional' + '\';\n';
            }
            routes += '         <Route  path=\'/:theme/' + configs.path + '\' Component={ ' + configs.component + ' }/>\n';
            category[configs.path.split('/')[1]] = { 'name': configs.name, 'category': configs.category };
            var curSearchObject = {name:configs.name,uid:uid,path:configs.path};
            curSearchObject.component =  configs.path.split('/')[0].replace(/-/g,'');
            var url = configs.path.split('/')[1];
            instance.addDoc(curSearchObject);
            uid++;
        }
        category['defaultSample'] = configCollection[0].path;
        var routeContent = fs.readFileSync('./src/common/templates/route-template', 'utf8');
        routeContent = routeContent.replace(/{{routerimports}}/, localimports);
        routeContent = routeContent.replace(/{{component}}/g,componentName);
        routeContent = routeContent.replace(/{{routes}}/, routes);
        routeContent = routeContent.replace(/{{category}}/,JSON.stringify(category));
        imports += 'import { '+componentName+'Routes } from \'../'+ path.split('/')[2] + '/' + componentName+'-routes\';\n';
        categories += '"' + compName + '": ' + JSON.stringify(category) + ',\n';
        compRoutes += '        {' +componentName+'Routes}\n';
        fs.writeFileSync(path+'/'+componentName+'-routes.tsx', routeContent);
    }
    categories = categories.slice(0, -2) + '\n}';
    var allroutes = fs.readFileSync('./src/common/templates/route-all-template', 'utf8');
    allroutes = allroutes.replace(/{{imports}}/,imports);
    allroutes = allroutes.replace(/{{routerCollection}}/,compRoutes);
    allroutes = allroutes.replace(/{{component}}/g, defaultComponent);
    allroutes = allroutes.replace(/{{category}}/, categories);
    fs.writeFileSync('./src/common/all-routes.tsx',allroutes);
    fs.writeFileSync('./src/common/search-index.json', JSON.stringify(instance.toJSON()));
    done();
}));
gulp.task('build', gulp.series(function (done) {
    // var sValue = shelljs.exec('node --max-old-space-size=4096 ./node_modules/gulp/bin/gulp.js react-build', { silent: true });
    if( shelljs.exec('node --max-old-space-size=4096 ./node_modules/gulp/bin/gulp.js react-build').code !==0){
      process.exit(1);   
    }
    done();
}));

gulp.task('react-build', gulp.series(function (done) {
    runSequence('copy-cldr','create-locale','generate-router','jsx','stack-json','styles','scripts','bundle','cssfile', done);
}));

gulp.task('bundle', gulp.series(function () {
    return gulp.src("./src/common/index.js")
    .pipe(gulpWebpack(webpackConfig, webpack))
    .pipe(gulp.dest('dist/'));
}));

/**
 * Generates .jsx copies of the .tsx samples so the Source tab can show them.
 */
gulp.task('jsx', gulp.series(function (done) {
    var ts = require('typescript');
    var files = glob.sync('./src/spreadsheet/*.tsx', { ignore: ['./src/**/*-routes.tsx', './src/**/config.tsx'] });
    files.forEach(function (f) {
        var out = ts.transpileModule(fs.readFileSync(f, 'utf8'), { compilerOptions: { jsx: ts.JsxEmit.Preserve, target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext } });
        fs.writeFileSync(f.replace(/\.tsx$/, '.jsx'), out.outputText);
    });
    done();
}));
/**
 * Writes the StackBlitz project data (-stack.json) for each sample from its .jsx source.
 */
gulp.task('stack-json', gulp.series(function (done) {
    var packageDependencies = extend({}, packageJson.dependencies, packageJson.devDependencies);
    var syncfusionVersion = packageJson.dependencies['@syncfusion/ej2'];
    var sampleBasePath = path.resolve('./src/common/sample-base');
    var sampleBaseShim = "import * as React from 'react';\n" +
        "export class SampleBase extends React.PureComponent {}\n" +
        "export function updateSampleSection() {}\n" +
        "export function updateAISampleSection() {}\n";

    function resolveLocalImport(fromFile, request) {
        var target = path.resolve(path.dirname(fromFile), request);
        var candidates = [target, target + '.jsx', target + '.js', target + '.tsx', target + '.ts',
            target + '.css', target + '.json', path.join(target, 'index.js')];
        for (var i = 0; i < candidates.length; i++) {
            if (fs.existsSync(candidates[i]) && fs.statSync(candidates[i]).isFile()) {
                return candidates[i];
            }
        }
        throw new Error('Unable to resolve StackBlitz sample import "' + request + '" from ' + fromFile);
    }

    function addSampleFile(sourcePath, files, dependencies, visited) {
        sourcePath = path.resolve(sourcePath);
        var outputPath = path.relative(process.cwd(), sourcePath).replace(/\\/g, '/');
        if (visited[outputPath]) {
            return;
        }
        visited[outputPath] = true;

        if (sourcePath.indexOf(sampleBasePath) === 0) {
            files['src/common/sample-base.js'] = sampleBaseShim;
            dependencies.react = packageDependencies.react;
            return;
        }

        var source = fs.readFileSync(sourcePath, 'utf8');
        files[outputPath] = source;
        var match;
        var sourceImports = /\b(?:from\s*|import\s*)['"]([^'"]+)['"]/g;
        while ((match = sourceImports.exec(source)) !== null) {
            var request = match[1];
            if (request.charAt(0) === '.') {
                addSampleFile(resolveLocalImport(sourcePath, request), files, dependencies, visited);
            } else {
                var packageName = request.indexOf('@') === 0
                    ? request.split('/').slice(0, 2).join('/')
                    : request.split('/')[0];
                dependencies[packageName] = packageDependencies[packageName] || '*';
            }
        }
    }

    glob.sync('./src/spreadsheet/*.jsx').forEach(function (f) {
        var files = {
            'public/index.html': '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="https://cdn.syncfusion.com/ej2/' + syncfusionVersion + '/{{theme}}.css"><title>Syncfusion React Sample</title></head><body><div id="root"></div></body></html>'
        };
        var dependencies = { react: packageDependencies.react, 'react-dom': packageDependencies['react-dom'] };
        var visited = {};
        var fileName = path.basename(f, '.jsx');
        addSampleFile(f, files, dependencies, visited);
        files['src/index.js'] = "import * as React from 'react';\n" +
            "import { createRoot } from 'react-dom/client';\n" +
            "import Sample from './spreadsheet/" + fileName + "';\n" +
            "createRoot(document.getElementById('root')).render(<Sample />);\n";
        var project = { dependencies: JSON.stringify(dependencies) };
        Object.keys(files).forEach(function (file) {
            project[file] = files[file];
        });
        fs.writeFileSync(f.replace(/\.jsx$/, '') + '-stack.json', JSON.stringify(project));
    });
    done();
}));
gulp.task('serve-max', gulp.series('react-build', function (done) {
    var browserSync = require('browser-sync');
    var bs = browserSync.create('Essential JS 2 react');
    var options = {
        server: {
            baseDir: './'
        },
        ui: false
    };
    bs.init(options, done);
}));

gulp.task('cssfile', gulp.series(function () {
    return gulp.src('./node_modules/@syncfusion/ej2/*.css')
        .pipe(gulp.dest('./styles/'));
}));
