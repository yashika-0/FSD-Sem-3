const fs = require('fs').promises;

//write in file
async function writeFile(){
    try {
        await fs.writeFile('promise.txt','Hello Yashika !');
        console.log('File created and data written successfully.');
    } catch(error){
        console.log('Error:',error);
    }
}
writeFile();

// read file
async function readFile(){
    try {
        const data = await fs.readFile('promise.txt','utf8');
        console.log('File content:');
        console.log(data);
    } catch(error){
        console.log('Error:',error);
    }
}
readFile();


//update file
async function appendFile(){
    try {
        await fs.appendFile('promise.txt','\nHow are you ?');
        console.log('file updated successfully!');
    } catch(error){
        console.log('Error:',error);
    }
}
appendFile();

async function unlinkFile(){
        try{
            await fs.unlink('del.txt');
            console.log('file deleted successfully');
        }catch(err){
            console.error("error",err);
        }
    }
    unlinkFile();
    
async function renameFile(){
    try{
        await fs.rename('promise.txt','promise_renamed.txt');
        console.log('file renamed successfully');
    }catch(err){
        console.error("error",err);
    }
}
renameFile();