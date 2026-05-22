import axios from "axios";


export const addNewCourse = async (file: File, title: string, description: string, price: string) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('title', title)
    formData.append('description', description)
    formData.append('price', price)
    axios.post(`/api/course/`, formData, {params: {title: title, description: description, price: price}}).then(res => {
        console.log(res.data)
    }).catch(err => {
        console.log(err)
    })
}



export const byCourse = (username: string, user_price: number) => {
    return fetch(`/api/transaction/select_course`, {
        method: "POST",
        headers: {
            accept: "application/json",
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            username: username, user_price: user_price
        })
    });
}

