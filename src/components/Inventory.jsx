
import { useState } from 'react'
import { containerStyle, inputStyle, buttonStyle } from '../shared/shared-styles'

const Inventory = () => {
    const [ itemName, setItemName ] = useState('')
    const [ items, setItems ] = useState([])

    const addItem = item => {
        if (item.trim() === '') return
        setItems([ item, ...items ])

    }

    const removeItem = index => {
        setItems(items.filter((_, i) => index !== i))
    }

    const handleKeyDown = key => {
        if (key === 'Enter') {
            addItem(itemName)
            setItemName('')
        }
    }

    return (
        <div className="inventory" style={containerStyle}>

            <h2>Inventory</h2>
            <input
                type="text" 
                style={inputStyle}
                placeholder="Enter item name"
                value={itemName}
                onChange={({ target }) => setItemName(target.value)}
                onKeyDown={({ key }) => handleKeyDown(key)}
            />
            { items.length ?
                <ul>
                    {items.map((item, index) => (
                        <li key={index}>{item}
                            <button 
                                style={buttonStyle}
                                onClick={() => removeItem(index)}
                            >x</button>
                        </li>
                    ))}
                </ul>
             : <p>No items in inventory.</p> }
        </div>
    )
}

export default Inventory