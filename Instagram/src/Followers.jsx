import React, { useEffect, useState } from 'react'
import axios from 'axios'


function Followers() {

    const [fw, setFw] = useState([]);
    const [unfw,setUnfw] = useState(0);
    useEffect(() => {
        axios.get('http://localhost:3000/followers')
            .then(data => setFw(data.data))
            .catch(err => console.log(err))
    }, [unfw]);

    const handleUnfollow = async(id)=>{
        axios.delete(`http://localhost:3000/followers/${id}`)
            .then(alert('Unfollowed'))
            .then(setUnfw(!unfw))
            .catch(err => console.log(err))
    }

    return (
        <div>
            {fw.length > 0 ? (
                fw.map(f => (
                    <div key={f.id} className="d-flex align-items-center gap-3 my-3">
                        <img className='follow-profile' src={f.profile_pic} alt={f.username} />
                        <h6 className="m-0">{f.username}</h6>
                        <button className='btn btn-secondary ms-auto me-2' onClick={()=>{handleUnfollow(f.id)}}>Remove</button>
                    </div>
                    
                ))
            ) : (<div>Loading</div>)}
        </div>
    )
}

export default Followers