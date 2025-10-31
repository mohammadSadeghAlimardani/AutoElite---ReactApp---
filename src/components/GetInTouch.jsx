import axios from "axios";
import { Form, redirect } from "react-router-dom";
import { toast } from "react-toastify";

const postURL = "https://jsonplaceholder.typicode.com/posts";

export const action = async ({ request }) => {
    try {
        const formData = await request.formData();
        const data = Object.fromEntries(formData);
        const response = await axios.post(`${postURL}`, data);
        if (response.status === 201) {
            toast.success("data was sent to API successfully");
            return redirect("/");
        }
        return response;
    } catch (error) {
        return error;
    }
};

const GetInTouch = () => {
    return (
        <div className="getInTouch">
            <div className="section-center getInTouch-center">
                <h2 className="section-title">get in touch</h2>
                <Form className="getInTouch-form" method="POST">
                    <div>
                        <input
                            type="text"
                            name="firstName"
                            placeholder="First Name"
                            required
                        />
                        <input
                            type="text"
                            name="lastName"
                            placeholder="Last Name"
                            required
                        />
                    </div>
                    <div>
                        <input
                            type="text"
                            name="email"
                            placeholder="Email Address"
                            required
                        />
                    </div>
                    <div>
                        <input
                            type="text"
                            name="subject"
                            placeholder="Subject"
                            required
                        />
                    </div>
                    <div>
                        <textarea
                            name="yourMessage"
                            placeholder="Your Message"
                            required
                        ></textarea>
                    </div>
                    <button type="submit" className="btn btn-info">
                        submit
                    </button>
                </Form>
            </div>
        </div>
    );
};

export default GetInTouch;
