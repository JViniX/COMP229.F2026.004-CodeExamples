const { getFirestore } = require('firebase-admin/firestore');
let { projectModel } = require('../models/projectsFb');

const db = getFirestore();

const COLLECTION_NAME = 'projects';

module.exports.processAdd = async function (req, res, next) {
    try {
        let item = projectModel(req.body);

        let result = await db.collection(COLLECTION_NAME).add(item);
        console.log(result);

        res.json(
            {
                success: true,
                message: "Project added successfully.",
                data: {
                    id: result.id,
                    ...item
                }
            }
        );

    } catch (error) {
        next(error);
    }
};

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
            message: "Projects list retrieved successfully.",
            data: list
        });
    } catch (error) {
        console.log(error);
        next(error);
    }

}

module.exports.processEdit = async function (req, res, next) {

    try {
        let docRef = db.collection(COLLECTION_NAME).doc(req.params.id);
        let docSnapshot = await docRef.get();

        if (!docSnapshot.exists) {
            throw new Error(`Project not updated. Are you sure it exists?`);
        }

        let updatedProject = projectModel(req.body);
        await docRef.update(updatedProject);

        res.json({
            success: true,
            message: "Project updated successfully.",
        });
    } catch (error) {
        console.log(error);
        next(error);
    }
}

module.exports.getByID = async function (req, res, next) {

    try {
        let itemDoc = await db.collection(COLLECTION_NAME).doc(req.params.id).get();

        if (!itemDoc.exists) {
            throw new Error(`Project not found`);
        }

        res.json({
            success: true,
            message: `Project retrieved successfully.`,
            data: { 
                id: itemDoc.id, 
                ...itemDoc.data() 
            }
        });
        
    } catch (error) {
        console.log(error);
        next(error);
    }

}

module.exports.processDelete = async function (req, res, next) {

    try {

        let docRef = db.collection(COLLECTION_NAME).doc(req.params.id);
        let docSnapshot = await docRef.get();

        if (!docSnapshot.exists) {
            throw new Error(`Project not deleted. Are you sure it exists?`);
        }

        await docRef.delete();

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

