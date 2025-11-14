
// promises examples 

import {readFile} from 'fs/promises';
// console.log(await readFile('read.txt'));


// callback based
import {readFile as read} from 'fs';

read('read.txt', (err, data) =>{
    if(err) throw err;

    // console.log(data);
})


// synchronous
import fs from 'fs';
// console.log(fs.readFileSync('read.txt'));


// filehandle -> using open from promises fs, commonly use for streaming
import {open} from 'fs/promises';

const fd = await open('./read.txt');
const fileStream = fd.createReadStream();

let data = ''
fileStream.on('data', ch => {
    data += ch.toString();
})
fileStream.on('end', () => console.log(data))


// common 
// fsPromises.open(path, flags[, mode])
// fsPromises.access(path[, mode])

// fsPromises.appendFile(path, data[, options])
// fsPromises.copyFile(src, dest[, mode])
// fsPromises.readFile(path[, options])

// fsPromises.mkdir(path[, options])
// fsPromises.opendir(path[, options])
// fsPromises.readdir(path[, options])
// fsPromises.writeFile(file, data[, options])



// Advance 

// fsPromises.chmod(path, mode)
// fsPromises.chown(path, uid, gid)
// fsPromises.cp(src, dest[, options])
// fsPromises.glob(pattern[, options])
// fsPromises.lchmod(path, mode)
// fsPromises.lchown(path, uid, gid)
// fsPromises.lutimes(path, atime, mtime)
// fsPromises.link(existingPath, newPath)
// fsPromises.lstat(path[, options])
// fsPromises.mkdtemp(prefix[, options])
// fsPromises.mkdtempDisposable(prefix[, options])
// fsPromises.readlink(path[, options])
// fsPromises.realpath(path[, options])
// fsPromises.rename(oldPath, newPath)
// fsPromises.rmdir(path[, options])
// fsPromises.rm(path[, options])
// fsPromises.stat(path[, options])
// fsPromises.statfs(path[, options])
// fsPromises.symlink(target, path[, type])
// fsPromises.truncate(path[, len])
// fsPromises.unlink(path)
// fsPromises.utimes(path, atime, mtime)
// fsPromises.watch(filename[, options])
// fsPromises.constants