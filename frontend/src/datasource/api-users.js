


let baseUrl = import.meta.env.VITE_APP_APIURL;

const create = async (user) => {
    try {
        let response = await fetch(baseUrl + "/api/users", {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(user)
        });

        return await response.json();
    } catch (error) {
        console.log(error);
        return {
            success: false,
            message: error?.message || 'Unable to connect to the users API.'
        };
    }
}

export { create };