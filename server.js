const http = require("http");


const server = http.createServer((request, response) => {
    const requestUrl = request.url;
    console.log("Request URL: ", requestUrl);
    const requestMethod = request.method;
    console.log("Request Method: ", requestMethod);
    if(requestUrl === "/home"){
        response.end("Welcome to Home Page");
    } else if(requestUrl === "/aboutus"){
        response.end("Welcome to About Page");
    } else {
        response.end("Initial Setup");
    }
});

server.listen(3000);