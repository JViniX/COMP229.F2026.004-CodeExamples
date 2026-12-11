const { getFirestore } = require('firebase-admin/firestore');
const db = getFirestore();
const { userModel } = require('../models/usersFb');

const COLLECTION_NAME = 'users';

module.exports.processAdd = async function (req, res, next) {
  try {
    console.log(req.body);
    let item = userModel(req.body);

    let result = await db.collection(COLLECTION_NAME).add(item);
    console.log(result);

    res.json({
      success: true,
      message: `User created successfully.`,
      data: { id: result.id, ...item }
    });

  } catch (error) {
    console.log(error);
    next(error);
  }

}