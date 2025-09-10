import { useState } from 'react';
import './App.css'
import Element from './components/Element'

function App() {

    const [hideAtomicNumber, setHideAtomicNumber] = useState(false);
    const [hideAtomicMass, setHideAtomicMass] = useState(false);
    const [hideName, setHideName] = useState(false);

    return (
        <div className='app-container'>
            <Element
                hideAtomicNumber={hideAtomicNumber}
                hideAtomicMass={hideAtomicMass}
                hideName={hideName}
            />

            <div className='input-container'>
                <div className='input-section'>
                    <label>Hide Atomic Number</label>
                    <input type="checkbox" onChange={(ev) => setHideAtomicNumber(ev.target.checked)} />
                </div>

                <div className='input-section'>
                    <label>Hide Atomic Mass</label>
                    <input type="checkbox" onChange={(ev) => setHideAtomicMass(ev.target.checked)} />
                </div>

                <div className='input-section'>
                    <label>Hide Name</label>
                    <input type='checkbox' onChange={(ev) => setHideName(ev.target.checked)} />
                </div>
            </div>
        </div>
    )
}

export default App;
