let express = require('express');
let bodyParser = require('body-parser');
let viewEngine = require('./config/viewEngine');
let initWebRoutes = require('./route/web');
let connectDB = require('./config/configdb');
require('dotenv').config();

let app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
viewEngine(app);
initWebRoutes(app);
connectDB();

let port = process.env.PORT || 6969

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});