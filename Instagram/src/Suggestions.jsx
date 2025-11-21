import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Suggestions() {

    const [pro, setPro] = useState(null);
    const [sug, setSug] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/profile')
            .then(data => data.json())
            .then((data => setPro(data)))
            .catch(err => console.log(err))

        fetch('http://localhost:3000/suggestions')
            .then(data => data.json())
            .then((data => setSug(data)))
            .catch(err => console.log(err))
    }, []);

    const handleFollow = async (id,username,profile_pic)=>{
        axios.post('http://localhost:3000/followers',{"id":id,"username":username,"profile_pic":profile_pic})
        .then(alert('followed'))
        .catch(err=>console.log(err))
    }

    return (
        <div>
            <div className='suggestions w-75 m-5'>
                {pro ?
                    <div className='d-flex'>
                        <img className="rounded-circle db" src={pro.profile_pic} alt='Profile Picture' />
                        <h5 className='mb-3'>{pro.username}</h5>
                        <small className='ms-auto text-primary'>Switch</small>
                    </div>
                    : <p>Loading</p>}
                <div className='d-flex mt-2 mb-3'>
                    <h5 className='fs-6'>Suggested for you</h5>
                    <h5 className='ms-auto mt-2' style={{ fontSize: "11px" }}>See All</h5>
                </div>
                {sug.length > 0 ? (
                    <div>{sug.map((s) => (
                        <div className='m-2' key={s.id}>
                            <div className='d-flex'>
                                <img className="rounded-circle db" src={s.profile_pic} alt='Profile Picture' />
                                <h5 className='mb-3'>{s.username}</h5>
                                <a className='ms-auto text-primary fs-6 cursor-pointer' onClick={()=>{handleFollow(s.id,s.username,s.profile_pic)}}>Follow</a>
                            </div>
                        </div>
                    ))}</div>
                ) : (
                    <div>Loading Posts</div>
                )}

            </div>
        </div>
    )
}

export default Suggestions