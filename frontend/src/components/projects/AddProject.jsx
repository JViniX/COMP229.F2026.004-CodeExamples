import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProjectForm from './ProjectForm';
import MyModal from '../MyModal';
import ProjectModel from '../../datasource/projectModel';
import { create } from '../../datasource/api-projects';
import { uploadProjectImage } from '../../datasource/firebase-storage';

function AddProject() {
    let navigate = useNavigate();
    let [project, setProject] = useState(new ProjectModel());
    let [isUploading, setIsUploading] = useState(false);
    let [errorMsg, setErrorMsg] = useState('')

    const handleChange = (event) => {
        const { name, value } = event.target;
        setProject((prevProject) => ({ ...prevProject, [name]: value }));
    }

    const handleSubmit = async (event, selectedImage) => {
        event.preventDefault(); // Cancels the default action of the form submission (page reload)
        setErrorMsg('');

        try {
            setIsUploading(true);

            let payload = { ...project };

            if (selectedImage) {
                const uploadResult = await uploadProjectImage(selectedImage); // Upload the selected image to Firebase Storage and get the download URL and storage path

                payload = {
                    ...payload,
                    imageUrl: uploadResult.imageUrl,
                    imagePath: uploadResult.imagePath
                };
            }

            let res = await create(payload);

            if (res.success) {
                alert(res.message);
                navigate('/admin/projects');
            } else {
                setErrorMsg(res.message);
            }

        } catch (err) {
            setErrorMsg(err.message);
            console.log(err);
        } finally {
            setIsUploading(false);
        }
    }

    return (
        <div className="container" style={{ paddingTop: 80 }}>
            {isUploading &&
                <MyModal message="Creating project..." />
            }
            <div className="row">
                <div className="offset-md-3 col-md-6">
                    <h1>Add Project Item</h1>
                    <p className="flash"><span>{errorMsg}</span></p>
                    <ProjectForm
                        project={project}
                        handleChange={handleChange}
                        handleSubmit={handleSubmit}
                    />

                </div>
            </div>
        </div>
    )
}

export default AddProject;