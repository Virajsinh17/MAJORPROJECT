const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapasync = require("../utils/wrapasync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../Models/review.js");
const Listing = require("../Models/listing.js");
const {validateReview , isLoggedIn } = require("../middleware.js");


//Review 
//POST Review Route
router.post("/", isLoggedIn ,validateReview , wrapasync( async(req,res) => {
  let listing = await Listing.findById(req.params.id);
   
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id ;
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();
    req.flash("success" , "New Review Created");
    res.redirect(`/listings/${listing._id}`);
}));

//DELETE
//Delete Review Route
router.delete("/:reviewId", wrapasync( async ( req, res) => {

    let {id , reviewId} = req.params;

    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success" , "Review Deleted");
    res.redirect(`/listings/${id}`);
}))


module.exports = router;