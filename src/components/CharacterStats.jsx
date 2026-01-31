
import { useState } from 'react'
import { containerStyle, buttonStyle } from '../shared/shared-styles.js'

const CharacterStats = () => {

    const [ strength, setStrength ] = useState(10)
    const [ skillPoints, setSkillPoints ] = useState(5)

    // const updateStrength = (amount) => {
    //     if (strength + amount < 0) return
    //     setStrength(strength + amount)
    // }

    const increaseStat = () => {
        if (skillPoints <= 0) return
        setStrength(strength + 1)
        setSkillPoints(skillPoints - 1)
    }

    const decreaseStat = () => {
        if (strength <= 0) return
        setStrength(strength - 1)
        setSkillPoints(skillPoints + 1)
    }


    const isDisabled = () => strength <= 0

    return (
        <div className="character" style={containerStyle}>
            <h2>Character Stats</h2>
            <div>Skill Points {skillPoints}</div>
            <div>
            <button 
                onClick={() => decreaseStat()} 
                style={buttonStyle}
                disabled={isDisabled()}
            >-</button>

            <span>Strength: {strength}</span>

            <button 
                onClick={() => increaseStat()} 
                style={buttonStyle}
            >+</button>
            </div>
        </div>
    )
}

export default CharacterStats