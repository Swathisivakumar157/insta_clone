import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Story() {

    const [st, setSt] = useState([]);
    const navigate=useNavigate();

    let tot=0;

    useEffect(() => {
        fetch('http://localhost:3000/story')
            .then(data => data.json())
            .then((data => setSt(data)))
            .catch(err => console.log(err))
    },[]);
    return (
        <div className='story-container d-flex'>
            <div className='d-none'>{tot=st.length}</div>
            {st.length > 0 ? (
                st.map((s)=>(
                    <div className="story-item" key={s.id} onClick={()=>{navigate(`/story/${s.id}/${tot}`)}}>
                        <div className="story-dp-wrapper">
                        <img src={s.user.profile_pic} alt="dp" className='story-dp rounded-circle' />
                        </div>
                        <h5 className='story-username mb-3'>{s.user.username}</h5>
                    </div>
                ))
            ):(
                <p>Loading</p>
            )}
        </div>
    )
}

export default Story