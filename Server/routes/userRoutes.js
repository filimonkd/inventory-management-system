import express from 'express'
import * as authController from '../controllers/authController.js'

const router = express.Router()

//localhost:3000
router
    .post("/signup",authController.signUp)
router
    .post("/login",authController.login)

export default router
