const express = require("express");
const router = express.Router();
const wrapasync = require("../utils/wrapasync.js");
const Listing = require("../Models/listing.js");
const {isLoggedIn , isOwner ,validateListing} = require("../middleware.js");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage })


//Index route
router.get("/", wrapasync(async (req,res) => {
     const allListings  = await Listing.find({});
     res.render("listings/index.ejs" , {allListings});
}));
//new route
router.get("/new" , isLoggedIn, (req,res) => {
    res.render("listings/new.ejs");
});

 //show route
router.get("/:id", wrapasync(async(req,res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({path:"reviews", populate :{ path :"author",}},).populate("owner");
        if(!listing){
        req.flash("error" , "Listing you requested for does not exist");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs", {listing} ); 
}));


// EDIT ROUTE - Display Edit Form
router.get("/:id/edit", isLoggedIn, isOwner, wrapasync(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing you requested does not exist!");
        return res.redirect("/listings");
    }

    res.render("listings/edit.ejs", { listing });
}));


//Create route
router.post("/",  upload.single("listing[image]"),validateListing , isLoggedIn, wrapasync(async (req,res, next) => {

    let url = req.file.path;
    let filename = req.file.filename;
    let newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = {url , filename};
    await newListing.save();
    req.flash("success" , "New Listing Created");
    res.redirect("/listings");
     
}));


// UPDATE ROUTE
router.put("/:id", isLoggedIn, isOwner, validateListing, wrapasync(async (req, res) => {
    let { id } = req.params;

    await Listing.findByIdAndUpdate(id, {
        ...req.body.listing
    }, {
        runValidators: true
    });

    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
}));


//Delete Route
router.delete("/:id", isLoggedIn ,isOwner ,wrapasync(async(req,res) => {
    let { id } = req.params;
    const deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
     req.flash("success" , "Listing Deleted");
       res.redirect("/listings");

}));

// Category Filter Route
router.get("/category/:category", wrapasync(async (req, res) => {

    let { category } = req.params;

    let allListings = await Listing.find({
        category: category
    });

    res.render("listings/index.ejs", { allListings });

}));

module.exports = router;