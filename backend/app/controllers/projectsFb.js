const { getFirestore } = require('firebase-admin/firestore');
const { getStorage } = require('firebase-admin/storage');
const db = getFirestore();
const bucket = getStorage().bucket();
let { projectModel } = require('../models/projectsFb');

const COLLECTION_NAME = 'projects';

const deleteStorageImage = async (imagePath) => {
  if (!imagePath) {
    return;
  }

  try {
    await bucket.file(imagePath).delete();
  } catch (error) {
    if (error.code !== 404) {
      console.log('Error deleting Storage image:', error);
    }
  }
};

module.exports.processAdd = async function (req, res, next) {
  try {

    let item = projectModel(req.body);
    // item.tags = req.body.tags.split(",").map(word => word.trim());
    // item.owner = req.auth.uid;

    let result = await db.collection(COLLECTION_NAME).add(item);
    console.log(result);

    res.json({
      success: true,
      message: `Project created successfully.`,
      data: { id: result.id, ...item }
    });

  } catch (error) {
    console.log(error);
    next(error);
  }

}

module.exports.getById = async function (req, res, next) {
  try {
    let itemDoc = await db.collection(COLLECTION_NAME).doc(req.params.id).get();

    if (!itemDoc.exists) {
      throw new Error(`Project not found`);
    }

    res.json({
      success: true,
      message: `Project retrieved successfully.`,
      data: { id: itemDoc.id, ...itemDoc.data() }
    });

  } catch (error) {
    console.log(error);
    next(error);
  }
}


module.exports.processEdit = async function (req, res, next) {
  try {
    console.log(req.body);

    let docRef = db.collection(COLLECTION_NAME).doc(req.params.id);
    let docSnapshot = await docRef.get();

    if (!docSnapshot.exists) {
      throw new Error(`Project not updated. Are you sure it exists?`);
    }

    const existingProject = docSnapshot.data() || {};
    let updatedProject = projectModel(req.body);
    await docRef.update(updatedProject);

    // Delete the old image from Firebase Storage if it exists and is different from the new one
    if (existingProject.imagePath && existingProject.imagePath !== updatedProject.imagePath) {
      await deleteStorageImage(existingProject.imagePath); 
    }

    console.log('Updated successfully');

    res.status(200);
    res.json(
      {
        success: true,
        message: `Project updated successfully.`
      }
    );
  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.processDelete = async function (req, res, next) {
  try {
    let docRef = db.collection(COLLECTION_NAME).doc(req.params.id);
    let docSnapshot = await docRef.get();
    const existingProject = docSnapshot.data() || {};

    if (!docSnapshot.exists) {
      throw new Error(`Project not deleted. Are you sure it exists?`);
    }

    await docRef.delete();

    if (existingProject.imagePath) {
      await deleteStorageImage(existingProject.imagePath);
    }

    console.log('Deleted successfully');

    res.status(200);
    res.json(
      {
        success: true,
        message: `Project deleted successfully.`
      }
    );

  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.projectsList = async function (req, res, next) {
  try {
    let snapshot = await db.collection(COLLECTION_NAME).get();
    let list = [];

    snapshot.forEach(doc => {
      list.push({
        id: doc.id,
        ...doc.data()
      });
    });

    res.json({
      success: true,
      message: `Projects list retrieved successfully.`,
      data: list
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
}