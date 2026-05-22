import axios from "axios";

export async function logout() {
    return fetch(`/api/user/logout`, {
        method: "POST",
        headers: {
            accept: "application/json",
            'Content-Type': 'application/x-www-form-urlencoded',
        },
    });
}

// если почта есть в базе
export const login = (username: string, password: string) => {
    return fetch(`api/user/login`, {
        method: "POST",
        headers: {
            accept: "application/json",
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({username: username, password: password})
        /* body: JSON.stringify({username, password})*/
    });
}

export const registration = (username: string, password: string, email: string) => {
    return fetch(`api/user/`, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            username: email,
            password: password,
            name: username,
            ie_id: `${3}`
        })
    });
}

export const sendMessage = (username: string, phone: string, email: string, message: string) => {
    return fetch(`api/email/`, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            name: username,
            email_from: email,
            phone_number: phone,
            message: message
        })
    });
}
export const recoveryPassword = (username: string) => {
    return fetch(`api/user/recovery`, {
        method: "PUT",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            username: username
        })
    });
}

export const addNewUser = async (
    login: string,
    password: string,
    email: string,
    name: string,
    lastname: string,
    permission_id: number) => {
    try {
        const response = await axios.post(`/api/user/${JSON.stringify(
            {
                login: login,
                password: password,
                email: email, name: name,
                lastname: lastname,
                permission_id: permission_id
            })}`)
        if (response.status === 200) {
            console.log(response.data)
            return response.data.result
        } else if (response.status !== 200) {
            console.log(response.request.error);
        }
    } catch (error) {
        console.error(error);
    }
}
export const getUserProfile = async () => {
    try {
        const response = await axios.get(`/api/user/me`)
        if (response.status === 200) {
            console.log(response.data)
            return response.data.result
        } else if (response.status !== 200) {
            console.log(response.request.error);
        }
    } catch (error) {
        console.error(error);
    }
}
export const getAllUser = async () => {
    try {
        const response = await axios.get(`/api/user/all`)
        if (response.status === 200) {
            console.log(response.data)
            return response.data.result
        } else if (response.status !== 200) {
            console.log(response.request.error);
        }
    } catch (error) {
        console.error(error);
    }
}
export const getUserId = async (userId: number) => {
    try {
        const response = await axios.get(`/api/user/${userId}`)
        if (response.status === 200) {
            console.log(response.data)
            return response.data.result
        } else if (response.status !== 200) {
            console.log(response.request.error);
        }
    } catch (error) {
        console.error(error);
    }
}
export const putUserId = async (userId: number) => {
    try {
        const response = await axios.put(`/api/user/${userId}`)
        if (response.status === 200) {
            console.log(response.data)
            return response.data.result
        } else if (response.status !== 200) {
            console.log(response.request.error);
        }
    } catch (error) {
        console.error(error);
    }
}

export const putUserPasswordId = async () => {
    try {
        const response = await axios.put(`/api/user/recovery`)
        if (response.status === 200) {
            console.log(response.data)
            return response.data.result
        } else if (response.status !== 200) {
            console.log(response.request.error);
        }
    } catch (error) {
        console.error(error);
    }
}
export const deleteUserId = async (userId: number) => {
    try {
        const response = await axios.delete(`/api/user/${userId}`)
        if (response.status === 200) {
            console.log(response.data)
            return response.data.result
        } else if (response.status !== 200) {
            console.log(response.request.error);
        }
    } catch (error) {
        console.error(error);
    }
}


