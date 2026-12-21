import { useState,useEffect } from "react"


const mouseTracker = () => {

    const [coords, setcoords] = useState ({x: 0, y: 0});

    useEffect(() => {
        const handleMouseMove = (e) => {
            setcoords({x: e.clientX, y: e.clientY })
        };

        window. addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };

    }, []);

    return (
        <div>
            <p>Mouse X: {coords.x}</p>
            <p>Mouse Y: {coords.y}</p>
        </div>
    );
};

export default mouseTracker;
