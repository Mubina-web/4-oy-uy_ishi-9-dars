const validateBody = (req, res, next) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            status: "fail",
            message: "Body canbot be free"
        });
    }
    next();
};

export default validateBody;
