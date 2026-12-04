const Joi = require('joi');

 module.exports.listingSchema = Joi.object({

    listing : Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        price: Joi.number().required().min(0),
        location: Joi.string().required(),
        country: Joi.string().required(),
        category: Joi.string()
    .valid(
        "trending",
        "rooms",
        "mountain",
        "boat",
        "amazing-pool",
        "arctic",
        "iconic-cities",
        "castle",
        "farm",
        "camping",
        "domes",
        "beach"
    )
    .required(),
        image: Joi.object({
        url: Joi.string().allow("", null)
        }).default({ url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjRYybF06D9gqEkfa-gm3lybDFJtUOKEWS9sQ-EImluA&s" })
    }).required()
});


 module.exports.reviewSchema = Joi.object({
    review : Joi.object({
        rating : Joi.number().required().min(1).max(5),
        comment : Joi.string().required(),
    }).required()
 })