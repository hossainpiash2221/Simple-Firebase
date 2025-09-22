

import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import auth from '../../Firbase/firebase.init';
import { useState } from 'react';

const Login = () => {

    const [user, setUser] = useState();


    const provider = new GoogleAuthProvider();
    const gitHubProvider = new GithubAuthProvider();

    const handleGoogleSingIn = () => {
        signInWithPopup(auth, provider)
            .then((result) => {
                console.log(result.user);
                setUser(result.user)
            })
            .catch(error => {
                console.log('Error', error);
                setUser(null);
            })
    }

    const handleGitSingIn = () =>{
        signInWithPopup(auth, gitHubProvider)
        .then(result => {
            console.log(result.user)
            setUser(result.user )
        })
        .catch(error =>console.log('error',error)); 
    }

    const handleSignOUt = () =>{
        
        signOut(auth)
        .then(() => {
            console.log('sing out');
            setUser(null);
        })
        .catch(error => console.log(error))
    }

    return (
        <div>
            {/* <button onClick={() => handleGoogleSingIn()}>Login with google</button>
            <button onClick={handleSignOUt}>Sing out</button> */}

            {
                user ? <button onClick={handleSignOUt}>Sing out</button> :  <> 
                
                <button onClick={handleGoogleSingIn}>Login with google</button>
                <button onClick={handleGitSingIn}>Login with github</button>
                </>
            } 

            {
                user && <div>
                    <h4>{user.displayName}</h4>
                    <p>Email: {user.email}</p>
                    <img src={user.photoURL} alt="" />
                </div>

            }
        </div>
    );
};

export default Login;