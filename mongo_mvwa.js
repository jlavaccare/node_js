var http = require('http');
var url = require('url');
var query = require('querystring');
const readline = require('readline')
const fs = require('fs')
const MongoClient = require('mongodb').MongoClient;
const murl = "mongodb+srv://jlavac01:P9Vkx1NF6l4MJxpV@songs.etht21l.mongodb.net/?appName=Songs";

http.createServer(function (req, res) {
  res.writeHead(200, {'Content-Type': 'text/html'});
  urlObj = url.parse(req.url,true)
  path = urlObj.pathname;
  if (path == "/")
  {
    s = "<p>Enter place name or ZIP:</p><form action='/process' method='post'>"+
            "<input type='text' name='pz'><br />" +
            "<input type='submit'>" +
            "</form>";
	  res.write(s);
  }
  else if (path == "/process")
  {
	res.write ("Processing<br/>");
    	var body = '';
    	req.on('data', chunk => { 
              body += chunk.toString(); 
              console.log(body); });

    req.on('end', () => 
    { 
       res.write ("Raw data string: " + body +"<br/>");
	   var pz = query.parse(body).pz;    

       regx = new RegExp("[a-zA-Z]");
       let alpha = regx.test(pz[0]);

       if (alpha) {
            res.write ("place name: " + pz );
       } else {
            res.write ("zip: " + pz );
       }

    async function  mongo_fn(){
       const client = new MongoClient(murl);

    try{
            await client.connect();
            console.log("MongoDB connected");
            var dbo = client.db('new');
	        var collection = dbo.collection('places');

            if (alpha) {
                const items = await collection.find({name:pz}).toArray();
                items.forEach( (x) => {
                console.log(x);})
                    }  else {
                const items = await collection.find({zip:pz}).toArray();
                items.forEach( (x) => {
                console.log(x);})
                    } 		 
        } catch (error) {
            return console.log(error);
        } finally {
            if (client){
             await client.close();
            console.log("MongoDB closed");
        }
    }
    };
        mongo_fn();


        so = "<form action='/' method='post'>"+
            "<input type='submit' value='Start Over'>" +
            "</form>";
	    res.write(so);
       
		
        
        res.end();
        });
  }
}).listen(process.env.PORT, "0.0.0.0");
