import { createContext, useContext, useState } from "react";

const BudgetContext = createContext(null)

function BudgetProvider({ children }) {

    const defaultSettings = { budgetMode: false }

    function toggleBudgetMode() {
        const newPreferences = {
            ...preferences,
            budgetMode: !preferences.budgetMode
        }

        setPreferences(newPreferences)
    }

    function displayBudgetMode() {
        return preferences.budgetMode ? "Budget Mode On" : "Budget Mode Off"
    }

    const [preferences, setPreferences] = useState(defaultSettings)

    const value = { preferences, toggleBudgetMode, displayBudgetMode }

    return <BudgetContext.Provider value={value}>
        {children}
    </BudgetContext.Provider>

}

function useBudgetMode() {
    const context = useContext(BudgetContext)
    return context
}

export { BudgetProvider, useBudgetMode }