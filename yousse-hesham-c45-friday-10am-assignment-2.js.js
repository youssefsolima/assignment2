const path = require('node:path');
const fs = require('node:fs');
const fsPromises = require('node:fs/promises'); 
const EventEmitter = require('node:events');
const { text } = require('node:stream/consumers');
const emitter = new EventEmitter();
//1
function logs(){
  console.log(__filename);
  console.log(__dirname);
}
logs();
//2
function filename(x) {
    return path.basename(x);
}
console.log(filename('/user/files/report.pdf'));
//3
function build(obj) {
  return path.join(obj.dir, obj.name + obj.ext);
}
const input = { dir: "/folder", name: "app", ext: ".js" };
console.log(build(input));
//4
function extention(y) {
    return path.extname(y);
}
console.log(extention('/docs/readme.md'));
//5
function parsePath(z) {
  return {
    Name: path.basename(z, path.extname(z)),
    Ext: path.extname(z)
  };
}
console.log(parsePath('/home/app/main.js'));
//6
function check(filePath) {
  return path.isAbsolute(filePath);
}
console.log(check('/home/user/file.txt'));
//7
function joinSegments(...segments) {
  return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));
//8
function a(relativePath) {
  return path.resolve(relativePath);
}
console.log(a('./index.js'));
//9
function TwoPaths(path1, path2) {
  return path.join(path1, path2);
}
console.log(TwoPaths('/folder1', 'folder2/file.txt'));
//10
function deletFile(a) {
  fs.unlink(a, (err) =>{
    if (err) {
      console.error(err);
      }
      console.log(`the ${a} is deleted`);
    }
 )}
//11
function createFolder(name) {
 fs.mkdirSync(name);
  console.log("Success");
}
createFolder("myFolder");
//12
emitter.on("start", () =>{
  console.log("Welcome event triggered!");
});
emitter.emit("start");
//13
emitter.on("login", (username) => {
  console.log(`user logged is: ${username}`);
});
emitter.emit("login","youssef")
//14
function readFileSyncExample(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");
  console.log("the file content =>", content);
}
readFileSyncExample("text.txt");
//15
function writeAsync(path, content) {
 fs.writeFile(path, content, (err) => {
  if (err) {
   console.log("Error:", err);
  } else {
   console.log("File written successfully!");
 }
});
}
writeAsync("./async.txt", "Async save");
//16
if (fs.existsSync('text.txt')) {
  console.log('file exists');
} else {
  console.log('file donot exists');
}