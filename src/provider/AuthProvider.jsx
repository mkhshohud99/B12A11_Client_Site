import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithPopup } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import auth from '../firebase/firebase.config';
import axios from 'axios';


// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

    const [loading, setLoading] = useState(true);
    const [user, setUser] =useState(null);
    const googleProvider = new GoogleAuthProvider;
    const [role, setRole] = useState('');


    const registerWithEmailAndPassword=(email, pass)=>{
        return createUserWithEmailAndPassword(auth, email, pass)
    }

    const handleGoogleSignin=()=>{
        return signInWithPopup(auth, googleProvider)
    }


    
    

    useEffect(()=>{
        const unSubscribe= onAuthStateChanged(auth, (currentUser)=>{
            
                setUser(currentUser)
                setLoading(false)                
            })
            return()=>{
                unSubscribe();
            }
    },[])


    useEffect(()=>{
        if(!user) return;
        axios.get(`http://localhost:5000/users/role/${user.email}`)
                .then(res =>{
                    setRole(res.data.role)
                    setLoading(false) 
                })
},[user])

    console.log(role);


    
    const authData = {
        registerWithEmailAndPassword,
        setUser,
        user,
        handleGoogleSignin,
        loading,
    }
    return <AuthContext value={authData}>
        {children}
    </AuthContext>
};

export default AuthProvider;