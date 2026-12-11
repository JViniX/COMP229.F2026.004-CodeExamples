var express = require('express');
var router = express.Router();

var projectsController = require('../controllers/projectsFb');
var authController = require('../controllers/authFb');

router.get('/', projectsController.projectsList);

router.get('/:id', 
    authController.validateToken, 
    // authController.logToken, 
    projectsController.getById);
router.delete('/:id', 
    authController.validateToken, 
    // authController.logToken, 
    // projectsController.hasAuthorization, 
    projectsController.processDelete);

router.put('/:id', 
    authController.validateToken, 
    // authController.logToken, 
    // projectsController.hasAuthorization, 
    projectsController.processEdit);
router.post('/', 
    authController.validateToken, 
    // authController.logToken, 
    projectsController.processAdd);


module.exports = router;
