const a = () => {
    b();
    console.log("a");
};

const b = () => {
    c();
    console.log("b");
}

const c = () => {
    d();
    console.log("c");
}

const d = () => {
    console.log("d");
    setTimeout(() => {
        console.log("timer 1");
    }, 10);
    setTimeout(() => {
        console.log("timer 2");
    }, 0);
    setTimeout(() => {
        console.log("timer 3");
    }, 5);
    Promise.resolve().then(() =>{
        console.log("Promise Resolved");
    });
};

a(); 
console.log("final");


/* 
    initially callstack is empty
    a is push in the callstack
    b is push in the callstack

    b is executed
    b is pop
    a is exexuted
    a is pop
*/