import { bookModel } from "../../DB/models/books.model.js"
import { reviewModel } from "../../DB/models/review.model.js"
import mongoose from "mongoose";

export const getAllBooks = async(req, res, next) => {
    try {
        const books = await bookModel.find()

        res.json({message:'all books is here ✅ ', books})
    } catch (error) {
        next(error)
    }
    
}


export const bookByISBN= async(req, res, next) => {
    try {
        const { isbn } = req.params
        const book = await bookModel.findOne({ isbn })
        if (!book) {
            return res.status(404).json({message:'book not found'})
        }
        res.json({message :'book found successfully ', book})
        
    } catch (error) {
        next(error)
    }
    
}


export const bookByAuthor= async (req, res, next) => {
    try {
            const { author } = req.params
        const book = await bookModel.findOne({ author })
        if (!book) {
            return res.status(404).json({message:'book not found'})
        }
        
        res.json({message :'book found successfully ', book})
        
        
    } catch (error) {
        next(error)
    }
    
}


export const bookByTitle= async(req, res, next) => {
    try {
               const { title } = req.params
        const book = await bookModel.findOne({ title })
        if (!book) {
            return res.status(404).json({message:'book not found'})
        }
        res.json({message :'book found successfully ', book})
        
        
    } catch (error) {
        next(error)
    }
    
}



export const reviewForBook = async (req, res, next) => {
    try {
        const { isbn } = req.params;
        const book = await bookModel.findOne({ isbn }).populate("reviews");
    if (!book) return res.status(404).json({ message: "Book not found ❌" });

    res.json({
        message: "Book fetched successfully ✅",
        book,
    });
  } catch (error) {
    next(error);
  }
};


export const addBook = async (req, res, next) => {
  try {
    const { isbn, title, author } = req.body;

    // check if ISBN already exists
    const existingBook = await bookModel.findOne({ isbn });
    if (existingBook) {
      return res.status(409).json({ message: "Book already exists ❌" });
    }

    const book = await bookModel.create({ isbn, title, author });

    res.status(201).json({
      message: "Book added successfully ✅",
      book,
    });
  } catch (error) {
    next(error);
  }
};


export const addReviewToBook = async (req, res, next) => {
  try {
    const { isbn } = req.params;
    const { reviewer, comment } = req.body;


    const book = await bookModel.findOne({ isbn });
    if (!book) {
      return res.status(404).json({ message: "Book not found ❌" });
    }

    
    const review = await reviewModel.create({ reviewer, comment });

    book.reviews.push(review._id);
    await book.save();

    res.status(201).json({
      message: "Review added successfully ✅",
      book,
      review,
    });
  } catch (error) {
    next(error);
  }
};

export const addOrUpdateReview = async (req, res, next) => {
  try {
    const { isbn } = req.params;
    const userId = req.user._id; 
    const { comment } = req.body;

    if (!comment) return res.status(400).json({ message: "Comment is required" });


    const book = await bookModel.findOne({ isbn }).populate('reviews');
    if (!book) return res.status(404).json({ message: "Book not found" });

    let review = await reviewModel.findOne({ reviewer: userId, book: book._id });

    if (review) {
    
        review.comment = comment;
        await review.save();
        const populatedReview = await review.populate('reviewer', 'name email');
        return res.json({ message: "Review updated successfully ✅", review: populatedReview });
    }
    review = await reviewModel.create({
        reviewer: userId,
        comment,
        book: book._id,
    });

    book.reviews.push(review._id);
    await book.save();

    const populatedReview = await review.populate('reviewer', 'name email');
    res.status(201).json({ message: "Review added successfully ✅", review: populatedReview });

  } catch (error) {
    next(error);
  }
};






export const deleteReview = async (req, res, next) => {
  try {
    const { isbn } = req.params;

   
    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "Unauthorized: user not found" });
    }

    
    const userId = new  mongoose.Types.ObjectId(req.user._id);

    const book = await bookModel.findOne({ isbn }).populate("reviews");
    if (!book) return res.status(404).json({ message: "Book not found" });

    console.log("Deleting review for user:", userId.toString(), "book:", book._id.toString());

    
    const review = await reviewModel.findOneAndDelete({
      reviewer: userId,
      book: book._id,
    });

    if (!review) {
      console.log("Review not found");
      return res.status(404).json({ message: "Review not found for this user" });
    }

    // Remove deleted review from book.reviews array
    book.reviews = book.reviews.filter(
      (r) => r.toString() !== review._id.toString()
    );
    await book.save();

    res.json({ message: "Review deleted successfully ✅" });
  } catch (error) {
    next(error);
  }
};




