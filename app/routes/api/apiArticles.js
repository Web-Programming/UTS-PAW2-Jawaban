const express = require('express');
const router = express.Router();
const controllerArticle = require('../../controllers/controllerArticle');

router.post('/', controllerArticle.create);
router.get('/:id', controllerArticle.detail);
router.get('/', controllerArticle.all);

module.exports = router;