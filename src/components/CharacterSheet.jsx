
import { useState } from 'react'
import { containerStyle, inputStyle } from '../shared/shared-styles.js'

const CharacterSheet = () => {
    const [ character, setCharacter ] = useState({
        name: 'Hero',
        health: 100,
        mana: 50
    })

    const updateName = newName => {
        setCharacter({
            ...character,
            name: newName
        })
    }

    return (
        <div className="character-sheet" style={containerStyle}>
            <input 
                type="text" 
                style={inputStyle}
                value={character.name}
                onChange={({ target }) => updateName(target.value)}
            />
            <h2>Character Sheet</h2>
            <p>Name: {character.name}</p>
            <p>Health: {character.health}</p>
            <p>Mana: {character.mana}</p>
        </div>
    )
}

export default CharacterSheet