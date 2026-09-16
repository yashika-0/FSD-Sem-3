const fs= require('fs');
fs.writeFileSync('secastudent.txt','This is the experiment no. 2','utf8');
//console.log('File is written succesfully');
fs.appendFileSync('secastudent.txt','\nNow appended','utf8');
console.log(fs.readFileSync('secastudent.txt','utf8'));
//fs.unlinkSync('example.txt');
//console.log('File is deleted successfully here');
//fs.mkdirSync('sample folder');
//console.log('Folder created successfully.');

if(fs.existsSync('secastudent.txt')){
    console.log('File exits')
}else{
    console.log('File not found , need to create this file');
}