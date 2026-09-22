const EventEmitter = require('events');
const myEmitter = new EventEmitter();
// .on() is an event listener
myEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}! Welcome to Node.js`);
});
myEmitter.on('exit',() => {
    console.log("Application Closed.");
});
// .emit() is to trigger the event.
myEmitter.emit('greet','2nd year');
myEmitter.emit('exit');