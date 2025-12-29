
import React from 'react';

const Header = ({ searchTerm, onSearchChange, user, onLogout }) => {
    return (
        <div className="header">
            <h2>Məhsullar</h2>
            <div className="header-right">
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="Axtar..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="search-input"
                    />
                </div>
                {user && (
                    <div className="user-menu">
                        <span className="user-name">
                            {user.firstName || user.email || user.username || 'İstifadəçi'}
                        </span>
                        <button className="logout-button" onClick={onLogout}>
                            Çıxış
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Header;