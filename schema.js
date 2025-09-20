const Joi = require('joi');

module.exports.touristsSchema = Joi.object({
    tourists:Joi.object({
        title: Joi.string().min(3).max(100).required(),
        description: Joi.string().required(),
        image: Joi.string().allow("",null),
        price: Joi.number().min(0).required(),
        location: Joi.string().required(),
        country: Joi.string().required()
    }).required()
});




// module.exports = schemaValidate;
