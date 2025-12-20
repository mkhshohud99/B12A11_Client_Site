import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import { updateProfile } from 'firebase/auth';
import auth from '../firebase/firebase.config';
import { FcGoogle } from "react-icons/fc";
import axios, { Axios } from 'axios';
import toast from 'react-hot-toast';


const Register = () => {

    const { registerWithEmailAndPassword, setUser, handleGoogleSignin } = useContext(AuthContext);
    const navigate = useNavigate();
    const [bloodGroup, setBloodGroup] = useState('');


    const handleOnSubmit = async (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const pass = e.target.password.value;
        const name = e.target.name.value;
        const location = e.target.location.value;
        const role = e.target.role.value;
        const photoUrl = e.target.photoUrl;
        const file = photoUrl.files[0];

        

        const image_hosting_key = import.meta.env.VITE_IMAGE_HOSTING_KEY
        const image_hosting_api = `https://api.imgbb.com/1/upload?key=${image_hosting_key}`




        const upperCase = /[A-Z]/;
        const lowerCase = /[a-z]/;
        if (pass.length < 6) {
            return alert('Password must have 6 letter');
        }
        if (!upperCase.test(pass)) {
            return alert('Password must have Uppercase letter');
        }
        if (!lowerCase.test(pass)) {
            return alert('Password must have Lowercase letter');
        }

        const res = await axios.post(image_hosting_api, { image: file }, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })

        const imgURL = res.data.data.display_url
        const formData = {
            name,
            email,
            bloodGroup,
            location,
            imgURL,
            IsActive: 'active',
            role,
        }

        if (res.data.success == true) {
            registerWithEmailAndPassword(email, pass)
                .then((userCredential) => {
                    updateProfile(auth.currentUser, {
                        displayName: name, photoURL: imgURL
                    }).then(() => {
                        setUser(userCredential)

                    }).catch((err) => {
                        console.log(err)
                    });


                    axios.post(`http://localhost:5000/users`, formData)
                        .then(res => {
                            console.log(res.data);
                        })

                    setTimeout(() => {
                        toast.success("Registration Successful", {
                            position: "top-center",
                            duration: 5000,
                            style: { width: '250px', height: '70px' },
                        });
                        navigate('/')

                    }, 1600);
                })
                .catch((err) => {
                    console.log(err)
                });
        }

    }




    const googleSignin = () => {
        handleGoogleSignin()
            .then((result) => {
                const user = result.user;
                setUser(user);
            })
            .catch((err) => {
                console.log(err)
            })
    }


    return (
        <div>
            <div className="hero bg-base-200 min-h-screen">
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <form onSubmit={handleOnSubmit} className="fieldset">
                            <label className="label">Name</label>
                            <input name='name' type="text" className="input" placeholder="Your full Name" />
                            <label className="label">Email</label>
                            <input name='email' type="email" className="input" placeholder="Email" />
                            <div className="form-control">

                                <label className="label">
                                    <span className="label-text font-bold ">Blood Group*</span>
                                </label>
                                <select
                                    className="select select-bordered w-full max-w-xs"
                                    value={bloodGroup}
                                    onChange={(e) => setBloodGroup(e.target.value)}
                                    required
                                >
                                    <option disabled selected value=''>Select your Blood Group</option>
                                    <option value="A+">A+</option>
                                    <option value="A-">A-</option>
                                    <option value="B+">B+</option>
                                    <option value="B-">B-</option>
                                    <option value="AB+">AB+</option>
                                    <option value="AB-">AB-</option>
                                    <option value="O+">O+</option>
                                    <option value="O-">O-</option>
                                </select>
                            </div>
                            <select defaultValue="Pick your role" className="select" name='role' required>
                                <option disabled={true}>Pick a role</option>
                                <option value='Donor'>Donor</option>
                                <option value='Patient'>Patient</option>
                            </select>
                            <label className="label">Location</label>
                            <input name='location' type="text" className="input" placeholder="Your Location" />
                            <label className="label">Password</label>
                            <input name='password' type="password" className="input" placeholder="Password" />
                            <label className="label">Photo URL</label>
                            <input name='photoUrl' type="file" className="input" placeholder="Past Photo URL" />
                            <div><Link to="/forgetPass" className="link link-hover">Forgot password?</Link></div>
                            <button onClick={googleSignin} className="btn"><FcGoogle /> Signup with google</button>
                            <div><span>Already have an account?</span> <Link className='text-blue-500' to={'/login'}>Login</Link></div>
                            <button className="btn btn-neutral mt-4">Register</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;