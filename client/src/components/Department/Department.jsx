import { NavLink } from "react-router-dom";


const Department = () => {



    return (
        <div>
            <div className="navbar bg-base-100 ">
                <div className="navbar-start">
                    <div className="dropdown">

                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 ">

                            <li>
                                <a>Dept</a>
                                <ul className="">
                                    <li><NavLink to='/cse'>CSE</NavLink></li>
                                    <li><NavLink to='/eee'>EEE</NavLink></li>
                                    <li><NavLink to='/bba'>BBA</NavLink></li>
                                    <li><NavLink to='/pharmacy'>Phermachy</NavLink></li>
                                    <li><NavLink to='/english'>English</NavLink></li>
                                    <li><NavLink to='/law'>LAW</NavLink></li>
                                </ul>
                            </li>
                           <li><NavLink to='/staff'>Staff</NavLink></li>

                        </ul>
                    </div>

                </div>
                <div className="navbar-center lg:flex">
                    <ul className="menu menu-horizontal gap-4">

                        <li>
                            <details>
                                <summary>Dept</summary>
                                <ul className=" bg-base-100  z-1">
                                    <li><NavLink to='/cse'>CSE</NavLink></li>
                                    <li><NavLink to='/eee'>EEE</NavLink></li>
                                    <li><NavLink to='/bba'>BBA</NavLink></li>
                                    <li><NavLink to='/pharmacy'>Phermachy</NavLink></li>
                                    <li><NavLink to='/english'>English</NavLink></li>
                                    <li><NavLink to='/law'>LAW</NavLink></li>
                                </ul>
                            </details>
                        </li>
                        <li><NavLink to='/staff'>Staff</NavLink></li>

                    </ul>
                </div>

            </div>
        </div>
    );
};

export default Department;