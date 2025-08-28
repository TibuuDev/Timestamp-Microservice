// index.js
// where your node app starts

// init project
var express = require("express");
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC
var cors = require("cors");
app.use(cors({ optionsSuccessStatus: 200 })); // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static("public"));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + "/views/index.html");
});

// your first API endpoint...
app.get("/api/hello", function (req, res) {
  res.json({ greeting: "hello API" });
});

app.get("/api/:date?", (req, res) => {
  const { date } = req.params;

  if (date !== undefined) {
    // Verify date param is string or timestamp
    const event =
      !isNaN(parseInt(date, 10)) && parseInt(date, 10).toString() === date
        ? new Date(Number(date))
        : new Date(date);

    // Verify date object is valid 
    return isNaN(event.getTime())
      ? res.json({ error: "Invalid Date" })
      : res.json({ unix: event.getTime(), utc: event.toUTCString() });
  }

  // If there are no date param
  const now = new Date(Date.now());

  return res.json({
    unix: Date.now(),
    utc: now.toUTCString(),
  });
});

// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
