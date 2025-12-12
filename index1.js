//Part 1
//1
function logCurrentPath() {
  console.log({
    File: __filename,
    Dir: __dirname
  });
}

logCurrentPath();


//2
const path = require("path");

function getFileName(filePath) {
  return path.basename(filePath);
}

console.log(getFileName("/user/files/report.pdf")); 


//3
function buildPath(obj) {
  return path.format(obj);
}

console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));


//4
function getExtension(filePath) {
  return path.extname(filePath);
}

console.log(getExtension("/docs/readme.md"));


//5
function parsePath(filePath) {
  const parsed = path.parse(filePath);
  return {
    Name: parsed.name,
    Ext: parsed.ext
  };
}

console.log(parsePath("/home/app/main.js"));


//6
function isAbsolutePath(p) {
  return path.isAbsolute(p);
}

console.log(isAbsolutePath("/home/user/file.txt"));


//7
function joinSegments(...segments) {
  return path.join(...segments);
}

console.log(joinSegments("src", "components", "App.js"));


//8

function resolvePath(relativePath) {
  return path.resolve(relativePath);
}

console.log(resolvePath("./index.js"));


//9
function joinTwoPaths(path1, path2) {
  return path.join(path1, path2);
}

console.log(joinTwoPaths("/folder1", "folder2/file.txt"));


//10
const fs = require("fs");

function deleteFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.error("Error deleting the file:", err.message);
      return;
    }
    console.log(`The ${filePath.split("/").pop()} is deleted.`);
  });
}

deleteFile("/path/to/file.txt");


//11
function createFolderSync(folderPath) {
  try {
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }
    console.log("Success");
  } catch (err) {
    console.error("Error creating folder:", err.message);
  }
}

createFolderSync("./newFolder");


//12
const EventEmitter = require("events");

const emitter = new EventEmitter();

emitter.on("start", () => {
  console.log("Welcome event triggered!");
});

emitter.emit("start");


//13
emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

emitter.emit("login", "Ahmed");


//14
function readFileSync(filePath) {
  try {
    const data = fs.readFileSync(filePath, "utf8"); // read file as UTF-8 text
    console.log(`the file content => "${data}"`);
  } catch (err) {
    console.error("Error reading file:", err.message);
  }
}

readFileSync("./notes.txt");


//15
function writeFileAsync(filePath, content) {
  fs.writeFile(filePath, content, "utf8", (err) => {
    if (err) {
      console.error("Error writing file:", err.message);
      return;
    }
    console.log("File written successfully!");
  });
}

writeFileAsync("./async.txt", "Async save");


//16
function isDirectory(path) {
  try {
    return fs.existsSync(path) && fs.lstatSync(path).isDirectory();
  } catch (err) {
    console.error("Error:", err.message);
    return false;
  }
}

console.log(isDirectory("./notes.txt"));


//17
const os = require("os");

function getSystemInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch()
  };
}

console.log(getSystemInfo());