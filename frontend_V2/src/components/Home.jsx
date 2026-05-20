import React, { useEffect, useState } from 'react';
import './Home.css';
import { apibaseurl, callApi, imgurl } from '../lib';
import ProgressBar from './ProgressBar';
import Profile from './Profile';
import UserManager from './UserManager';

const FALLBACK_MENUS = [
    { mid: 1, menu: 'DashBoard', icon: 'dashboard.png' },
    { mid: 2, menu: 'My Task', icon: 'mytask.png' },
    { mid: 3, menu: 'User Manager', icon: 'usermanager.png' },
    { mid: 4, menu: 'Task Manager', icon: 'taskmanager.png' },
    { mid: 5, menu: 'My Profile', icon: 'myprofile.png' }
];

const Home = () => {

    const [fullname, setFullname] = useState("");
    const [isProgress, setIsProgress] = useState(false);
    const [token, setToken] = useState("");
    const [menuList, setMenuList] = useState(FALLBACK_MENUS);
    const [activeMenu, setActiveMenu] = useState(0);

    const [activeComponent, setActiveComponent] = useState(
        <div className='home-empty'>
            Please select a menu item.
        </div>
    );

    useEffect(() => {

        const storedtoken = localStorage.getItem("token");

        if (!storedtoken) {
            logout();
        }
        else {

            setToken(storedtoken);

            setIsProgress(true);

            callApi(
                "GET",
                apibaseurl + "/authservice/uinfo",
                null,
                null,
                loadUinfo,
                storedtoken
            );
        }

    }, []);

    function findMenuList(payload) {

        if (!payload || typeof payload !== 'object')
            return [];

        if (Array.isArray(payload))
            return payload;

        const keys = [
            'menulist',
            'menuList',
            'menus',
            'menu',
            'menu_items',
            'menuitems',
            'data',
            'result',
            'response'
        ];

        for (const key of keys) {

            const value = payload[key];

            if (Array.isArray(value))
                return value;

            if (value && typeof value === 'object') {

                const nested = findMenuList(value);

                if (nested.length)
                    return nested;
            }
        }

        return [];
    }

    function findFullname(payload) {

        if (!payload || typeof payload !== 'object')
            return '';

        const nameKeys = [
            'fullname',
            'fullName',
            'name',
            'username',
            'userName'
        ];

        for (const key of nameKeys) {

            if (payload[key])
                return payload[key];
        }

        if (payload.data && typeof payload.data === 'object') {
            return findFullname(payload.data);
        }

        return '';
    }

    function getComponent(mid) {

        const componentMap = {

            1:
                <div className='home-empty'>
                    Dashboard
                </div>,

            2:
                <div className='home-empty'>
                    My Task
                </div>,

            3:
                <UserManager logout={logout} />,

            4:
                <div className='home-empty'>
                    Task Manager
                </div>,

            5:
                <Profile logout={logout} />
        };

        return componentMap[mid] ||
            <div className='home-empty'>
                No component available.
            </div>;
    }

    function loadUinfo(res) {

        setIsProgress(false);

        console.log("loadUinfo response:", res);

        if (!res || res.code !== 200) {

            alert("Failed to load user info");

            setMenuList(FALLBACK_MENUS);

            setFullname("");

            setActiveMenu(0);

            setActiveComponent(
                <div className='home-empty'>
                    No menu available.
                </div>
            );

            return;
        }

        const fullnameValue = findFullname(res);

        const menuListValue = findMenuList(res);

        setFullname(fullnameValue);

        if (!menuListValue || menuListValue.length === 0) {

            setMenuList(FALLBACK_MENUS);

            setActiveMenu(1);

            setActiveComponent(getComponent(1));

            return;
        }

        setMenuList(menuListValue);

        const firstItem = menuListValue[0];

        const firstMid = firstItem?.mid ?? firstItem?.id ?? 1;

        setActiveMenu(firstMid);

        setActiveComponent(getComponent(firstMid));
    }

    function logout() {

        localStorage.clear();

        window.location.replace("/");
    }

    function loadModule(mid) {

        setIsProgress(true);

        setActiveMenu(mid);

        setActiveComponent(getComponent(mid));

        setIsProgress(false);
    }

    return (

        <div className='home'>

            <div className='home-header'>

                <img src="/logo.png" alt='' />

                <div className='info'>

                    {fullname}

                    <img
                        src="/shutdown.png"
                        alt=''
                        onClick={() => logout()}
                    />

                </div>

            </div>

            <div className='home-workspace'>

                <div className='home-menus'>

                    <ul>

                        {(menuList || []).map((m, index) => (

                            <li
                                key={m.mid ?? m.id ?? index}
                                className={
                                    activeMenu === (m.mid ?? m.id)
                                        ? 'active'
                                        : ''
                                }
                                onClick={() =>
                                    loadModule(m.mid ?? m.id)
                                }
                            >

                                {
                                    (m.icon || m.image)
                                        ?
                                        <img
                                            src={imgurl + (m.icon || m.image)}
                                            alt=''
                                        />
                                        :
                                        null
                                }

                                {
                                    m.menu ||
                                    m.name ||
                                    m.label ||
                                    m.title ||
                                    `Menu ${index + 1}`
                                }

                            </li>

                        ))}

                    </ul>

                </div>

                <div className='home-content'>

                    {activeComponent}

                </div>

            </div>

            <div className='home-footer'>

                Copyright @ 2026. All rights reserved.

            </div>

            <ProgressBar isProgress={isProgress} />

        </div>
    );
}

export default Home;