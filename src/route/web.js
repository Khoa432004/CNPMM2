let express = require('express');
let homeController = require('../controllers/homeController');

let router = express.Router();

let initWebRoutes = (app) => {
    router.get('/', (req, res) => {
        res.send('Hello World');
    });
    router.get('/get-crud', homeController.getCRUD);
    // CRUD routes
    router.get('/users', homeController.getFindAllCrud);
    router.get('/users/edit', homeController.getEditCRUD);
    router.get('/edit-crud', homeController.getEditCRUD); // alias
    router.post('/users', homeController.postCRUD);
    router.post('/post-crud', homeController.postCRUD);
    router.post('/users/update', homeController.putCRUD);
    router.post('/put-crud', homeController.putCRUD);
    router.get('/users/delete', homeController.deleteCRUD);
    router.get('/delete-crud', homeController.deleteCRUD); // alias
    return app.use("/", router);
}

module.exports = initWebRoutes;