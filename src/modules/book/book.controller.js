import { Router } from "express";
import * as bookService from './book.service.js'
import { authenticate } from "../../middleware/middleware.js";

const router = Router()
router.post('/', bookService.addBook)
router.post('/review/:isbn', bookService.addReviewToBook)

router.get('/', bookService.getAllBooks)
router.get('/isbn/:isbn', bookService.bookByISBN)
router.get('/author/:author', bookService.bookByAuthor)
router.get('/title/:title', bookService.bookByTitle)
router.get('/review/:isbn', bookService.reviewForBook)
router.delete('/review/:isbn',authenticate,bookService.deleteReview)

router.patch('/reviews/:isbn', authenticate, bookService.addOrUpdateReview);


export default router