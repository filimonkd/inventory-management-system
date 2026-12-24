import express from 'express'
import * as itemController from '../controllers/itemController.js'

const router = express.Router()

//localhost:3000
router
    .route("/")
    .get(itemController.getAllItems)
    .post(itemController.addItem)


router
    .route("/:id")
    .get(itemController.getOneItem)
    .patch(itemController.updateItem)
    .delete(itemController.deleteItem)

export default router
