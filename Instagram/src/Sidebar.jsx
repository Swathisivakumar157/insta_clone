import React from 'react';
import { useNavigate } from 'react-router-dom';

function Sidebar() {
    const navigate=useNavigate();
    return (
        <div className='sidebar m-3 position-fixed'>
            <div className='menu-top d-flex flex-column gap-3'>

                {/* Logo */}
                <img className="logo-text" src="/assets/text.png" alt="logo" />
                <img className="logo-icon" src="/assets/logo_text.jpg" alt="insta-icon" />

                <div className="side-item">
                    <i className="bi bi-house-door-fill"></i>
                    <span>Home</span>
                </div>

                <div className="side-item">
                    <i className="bi bi-search"></i>
                    <span>Search</span>
                </div>

                <div className="side-item">
                    <i className="bi bi-compass"></i>
                    <span>Explore</span>
                </div>

                <div className="side-item">
                    <i className="bi bi-play-btn"></i>
                    <span>Reels</span>
                </div>

                <div className="side-item">
                    <i className="bi bi-send"></i>
                    <span>Messages</span>
                </div>

                <div className="side-item">
                    <i className="bi bi-suit-heart"></i>
                    <span>Notifications</span>
                </div>

                <div className="side-item">
                    <i className="bi bi-plus-lg"></i>
                    <span>Create</span>
                </div>

                <div className="side-item" onClick={()=>{navigate('/profile')}}>
                    <img className="rounded-circle db" src="public\assets\profile1.png" alt='Profile Picture' />
                    <span>Profile</span>
                </div>
            </div>

            {/* Bottom section */}
            <div className='menu-bottom position-fixed bottom-0 d-flex flex-column gap-3 mb-3'>
                <div className="side-item">
                    <i className="bi bi-threads"></i>
                    <span>Threads</span>
                </div>

                <div className="side-item">
                    <i className="bi bi-list"></i>
                    <span>More</span>
                </div>
            </div>
        </div>
    );
}

export default Sidebar;
