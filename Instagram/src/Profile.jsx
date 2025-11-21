import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom';

function Profile() {

    const [pr, setPr] = useState(null);
    useEffect(() => {
        axios.get('http://localhost:3000/profile')
            .then(data => setPr(data.data))
            .catch(err => console.log(err))
    }, []);

    function HandleOnChange(e){
        setPr(prev=>({
            ...prev,
            [e.target.name]:e.target.value 
        }))
    }

    const handleUpdate = async()=>{
        axios.put('http://localhost:3000/profile',pr)
        .then(console.log("updated"))
        .catch(err=>(console.log(err)))
    }
    return (
        <div className='profile-container m-5'>
            {pr ? (
                <div className="profile-wrapper">
                    <div className="profile-left text-center">
                        <img className="profile-photo rounded-circle " src={pr.profile_pic} alt="profile"/>
                        <p className="bio mt-3">Chaos • Vibes • Unstoppable 🦋</p>
                    </div>
                    <div className="profile-right">
                        <div className="username-row">
                            <h2>{pr.username}</h2>
                            <i className="bi bi-gear fs-3 ms-3"></i>
                        </div>
                        <p className="mt-2">{pr.username.replace('_', ' ')}</p>
                        <div className="counts-row">
                            <span><strong>5</strong> posts</span>
                            <Link to="/followers" className="text-decoration-none text-dark"><strong>851</strong> followers</Link>
                            <Link to="/followers" className="text-decoration-none text-dark"><strong>708</strong> following</Link>
                        </div>
                        <input type="text"
                            value={pr.username}
                            name="username"
                            className='form-control my-4'
                            onChange={(HandleOnChange)}/>
                        <input type="text"
                            name="profile_pic"
                            value={pr.profile_pic}
                            className='form-control'
                            onChange={(HandleOnChange)} />

                        <button className='profile-button' onClick={handleUpdate}>Edit Profile</button>
                    </div>
                    </div>
                    ):(<div>Loading..</div>)}
                </div>
            )
}

            export default Profile