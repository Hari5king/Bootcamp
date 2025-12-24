import React from "react";

export default function App() {
    return (
        <div className="app">
            <aside className="sidebar">
                <div className="logo">
                    <span className="logo-icon">X</span>
                    <div>
                        <h3>Social</h3>
                        <p>Network</p>
                    </div>
                </div>

                <nav className="menu">
                    <button className="menu-item active">🏠 Home</button>
                    <button className="menu-item">🔍 Discover</button>
                    <button className="menu-item">🔔 Notifications</button>
                    <button className="menu-item">✉️ Messages</button>
                    <button className="menu-item">🔖 Saved</button>
                    <button className="menu-item">👥 Groups</button>
                    <button className="menu-item">👤 Profile</button>
                </nav>

                <button className="create-post">Create Post</button>

                <div className="profile">
                    <div className="avatar"></div>
                    <div>
                        <h4>Hari Kiran Jami</h4>
                        <p>@harikiranjami</p>
                    </div>
                    <span className="settings">⚙️</span>
                </div>
            </aside>


            <main className="content">
                <div className="tabs">
                    <button className="tab active">For You</button>
                    <button className="tab">Following</button>
                    <button className="tab">Trending</button>
                </div>


                <div className="card create-box">
                    <input placeholder="What's happening?" />
                    <div className="actions">
                        <div className="icons">
                            📷 😊 📍 📅
                        </div>
                        <button className="post-btn">Post</button>
                    </div>
                </div>


                <div className="card post">
                    <div className="post-header">
                        <div className="avatar small"></div>
                        <div>
                            <h4>
                                Omkar Amudala <span>@omkaramudala · 2h ago</span>
                            </h4>
                            <p className="post-text">
                                Just launched our new design system! Really excited about the
                                color palette and component library. Check it out and let me
                                know what you think!
                            </p>
                        </div>
                    </div>

                    <div className="post-image"></div>

                    <div className="post-actions">
                        <span>💬 45</span>
                        <span>🔁 234</span>
                        <span>❤️ 892</span>
                        <span>↗️</span>
                    </div>
                </div>
            </main>
        </div>
    );
}
