const { getAuth } = require('firebase-admin/auth');
const auth = getAuth();

module.exports.validateToken = function (req, res, next) {

    let token = req.header('Authorization') ? req.header('Authorization').substr(7) : ""; // Remove "Bearer " prefix

    auth.verifyIdToken(token, true)
        .then((decodedToken) => {
            console.log(decodedToken);
            req.auth = decodedToken;
            next();
        })
        .catch((error) => {
            // Handle error
            console.log(error);
            res.status(401).json({
                success: false,
                message: error.message.split('.')[0] // Return only the main error message
            });
        });

}

module.exports.logToken = async function (req, res, next) {
    console.log(req.headers);
    console.log(req.auth);
    next();
}