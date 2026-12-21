var fs     = require('fs');
var stream = require('stream');
var gulp   = require('gulp');
var babel  = require('gulp-babel');
var eslint = require('gulp-eslint-new');

gulp.task('clean', function () {
    return fs.promises.rm('lib', { recursive: true, force: true });
});

gulp.task('lint', function () {
    return gulp
        .src('src/**/*.js')
        .pipe(eslint())
        .pipe(eslint.format())
        .pipe(eslint.failAfterError());
});

function buildScripts (done) {
    stream.pipeline(
        gulp.src('src/**/*.js'),
        babel(),
        gulp.dest('lib'),
        done
    );
}

gulp.task('build', gulp.series(gulp.parallel('clean', 'lint'), buildScripts));
