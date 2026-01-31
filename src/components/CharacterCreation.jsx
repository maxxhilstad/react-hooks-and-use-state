
import { useState } from 'react'
import { containerStyle, inputStyle } from '../shared/shared-styles.js'

const CharacterCreation = () => {

    const [ characterName, setCharacterName ] = useState('')
    const [ level, setLevel ] = useState(1)
    const [ isWarrior, setIsWarrior ] = useState(false)

    return (
        <div className="character-creation" style={containerStyle}>
            <h2>Create Your Character</h2>
            <input
                type="text"
                style={inputStyle}
                value={characterName}
                onChange={({ target }) => setCharacterName(target.value)}
                placeholder="Character Name"
            />
            <input
                type="number"
                style={inputStyle}
                value={level}
                onChange={({ target }) => setLevel(parseInt(target.value))}
                min="1"
                placeholder="Starting Level"
            />
            <label style={inputStyle}>
                <input
                    type="checkbox"
                    checked={isWarrior}
                    onChange={({ target }) => setIsWarrior(target.checked)}
                />
                Warrior
            </label>
            <p>Previw: {characterName || 'Unknown'} (Level - {level}) - {isWarrior ? 'Warrior' : 'Mage'}</p>
        </div>
    )

}

export default CharacterCreation