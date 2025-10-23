const kaelum = require("kaelum");

const app = kaelum();

app.setConfig({
  cors: true,
  helmet: true,
  static: "public", // will serve ./public
  bodyParser: true, // default enabled — explicit for clarity
});

app.set('view engine', 'ejs');

const routes = require("./routes");
routes(app);



// Start server (explicit port for template demo)
//const PORT = process.env.PORT || 3000;
//app.start(PORT);

module.exports = app;