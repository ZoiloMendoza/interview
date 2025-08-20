const Joi = require('joi');

const userSchemaLogin = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
});

const userSchemaSignup = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    repeatPassword: Joi.string().valid(Joi.ref('password')).required()
});

const validateLogin = (req, res, next) => {
    const { error, value } = userSchemaLogin.validate(req.body, { abortEarly: false });
    if (error) {
        return res.status(400).json(['Por favor, completa todos los campos.']);
    }
    req.input = value
    next();
};

const validateSignup = (req, res, next) => {
    const { error, value } = userSchemaSignup.validate(req.body, { abortEarly: false });
    if (error) {
        return res.status(400).json(['Por favor, completa todos los campos.']);
    }
    req.input = value;
    next();
};

export { validateLogin, validateSignup };

