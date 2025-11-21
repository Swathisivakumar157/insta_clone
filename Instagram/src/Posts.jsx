import React, { useEffect, useState } from 'react'

function Posts() {

    const [post, setPost] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/posts')
            .then((data) => data.json())
            .then((data => setPost(data)))
            .catch(err => console.log(err))
    }, []);



    return (
        <div className='d-flex justify-content-center'>
            {post.length > 0 ? (
                <div>{post.map((p) => (
                    <div className='m-3' key={p.id}>
                        <div className='d-flex'>
                            <img className="rounded-circle db" src={p.user.profile_pic} alt='Profile Picture' />
                            <h5 className='mb-3'>{p.user.username}</h5>
                        </div>
                        <img className="img w-2" src={p.image} alt="Post" />
                        <div className="post-actions">
                            <div className="left-icons">
                                <i className="bi bi-heart"></i>
                                <i className="bi bi-chat"></i>
                                <i className="bi bi-send"></i>
                            </div>
                            <div className="right-icon">
                                <i className="bi bi-bookmark"></i>
                            </div>

                        </div>
                        <div>
                            <b>{p.likes}Likes</b>
                        </div>
                        <p>{p.caption}</p>
                    </div>
                ))}</div>
            ) : (
                <div>Loading Posts</div>
            )}
        </div>
    )
}

export default Posts