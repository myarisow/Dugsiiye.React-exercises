import { useState } from 'react';

const ToggleButton = () => {

    const [IsOn, setIsOn] = useState (false);

    const toggle = () => setIsOn (!IsOn);

    return(

        <div>
            <p>The button is{IsOn ? 'ON' : 'OFF'}</p>
            <button onClick={toggle}>{IsOn ? 'Turn OFF' : 'Turn ON'}</button>
        </div>
    );
};

export default ToggleButton;
