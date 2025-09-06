import React {useState, useEffect }from "react";
import './sidebar.css';
import SidebarButton from "./sidebarButton";
import { MdFavorite } from "react-icons/md";
import { FaGripfire, FaPlay } from "react-icons/fa";
import { FaSignOutAlt } from "react-icons/fa";
import { IoLibrary } from  "react-icons/io5";
import { MdSpaceDashboard } from "react-icons/md";


export default function Sidebar() {
    const [image, setImage] = useState(
        "https://cdn-p.smehost.net/sites/a6700d2fbaf642099802a57af8b10fe6/wp-content/uploads/2024/10/central-cee.png");
    
    useEffect(() => {
        const savedImage = localStorage.getItem("profile_image");
        if (savedImage) {
            setImage(savedImage);
        }
    }, []);
    return (
        <div className="sidebar-container">
            <img src={image} 
                className="profile-img" 
                alt="profile" 
            />
            <div>
                <SidebarButton title="Feed" to="/feed" icon={<MdSpaceDashboard />} />
                <SidebarButton title="Trending" to="/trending" icon={<FaGripfire />} />
                <SidebarButton title="Player" to="/player" icon={<FaPlay />} />
                <SidebarButton title="Favorites" to="/favorites" icon={<MdFavorite />} />
                <SidebarButton title="Library" to="/library" icon={<IoLibrary />} />
            </div>
            <SidebarButton title="Sign Out" to="" icon={<FaSignOutAlt />} />
        </div>
    );
}
