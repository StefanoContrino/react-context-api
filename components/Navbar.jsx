import { NavLink } from "react-router-dom";
import { useBudgetMode } from "../contexts/BudgetContext";

function Navbar() {

    const { displayBudgetMode, toggleBudgetMode } = useBudgetMode()

    return <>
        <div className="navbar">
            <p>E-Commerce</p>
            <nav>
                <NavLink className="link" to="/">HomePage</NavLink>
                <NavLink className="link" to="/About">About</NavLink>
                <NavLink className="link" to="/Products">Products</NavLink>
                <button onClick={toggleBudgetMode} className="btn">{displayBudgetMode()}</button>
            </nav>
        </div>
    </>
}

export default Navbar