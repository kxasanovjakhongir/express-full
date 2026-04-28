import {Router} from 'express'
// import {search, searchId, poster, putter, del} from '../controllers/user.controllers.js'
import userController from '../controllers/user.controllers.js'
const router=Router()

router.get('/', userController.search)
// router.get('/:id', userController.searchId)
// router.post('/', poster)
// router.put('/:id', putter)
// router.delete('/:id', del)

export { router}