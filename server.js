var express = require("express");
var app = express();
var port = process.eventNames.PORT || 8000;
app.listen(port, function(){
    console.log("server is running on port:http://localhost:"+port)
});