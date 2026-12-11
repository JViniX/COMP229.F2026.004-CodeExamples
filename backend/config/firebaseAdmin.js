const { cert, getApps, initializeApp } = require('firebase-admin/app');
require('dotenv').config()

module.exports = function(){

    const serviceAccount = JSON.parse(process.env.GCLOUD_SERVICE_KEY);
    const storageBucket = process.env.GCLOUD_STORAGE_BUCKET || `${serviceAccount.project_id}.firebasestorage.app`;

    // prevents initializeApp() from running twice in the same Node process.
    if (getApps().length > 0) {
        return getApps()[0];
    }

    const app = initializeApp({
      credential: cert(serviceAccount),
      storageBucket
    });

    console.log('====> Connected to Firebase.');
    console.log(`====> Using storage bucket: ${storageBucket}`);

    return app;
}