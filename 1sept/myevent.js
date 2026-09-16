const EventEmitter = require('events');
const myEvent = new EventEmitter();
myEvent.on('greet', (name) => {
    console.log(`Hello, ${name}!\nHow are you doing ?`);
});
myEvent.emit('greet','Yashika 😋');