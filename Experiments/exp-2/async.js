const fs = require('fs');
fs.writeFile('sample.txt','Welcome to full stack development',(err) =>{
    if(err) {
        console.log('Error creating file:',err);
        return;
    }
    console.log('File created successfully.');
}
)
fs.readFile('sample.txt','utf8',(err,data) =>{
    if(err){
        console.log('Error reading file:',err);
        return;
    }
    if(data){
        console.log('File read successfully.');
    }
})

fs.appendFile('sample.txt','\nSemester: 3',(err) =>{
    if (err){
        console.log('Error updating file:',err);
    }else{
        console.log('\n3. File updated successfully!');
    }
})

fs.readFile('sample.txt','utf8',(err,data) => {
    if (err){
        console.log('Error reading file:',err);
    }else{
        console.log('\n',data );
    }
})

fs.unlink('delete.js',(err) => {
    if (err){
        console.log('Error deleting file:',err);
        return;
    }else{
        console.log('file deleted successfully');
    }
})