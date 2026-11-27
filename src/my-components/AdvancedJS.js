// import all dependencies, other components
import { useState } from 'react'

// function component
function AdvancedJS() {

    const [activeDemo, setActiveDemo] = useState(1);

    const [leftItems, setLeftItems] = useState([
        { id: 1, name: 'iPhone' },
        { id: 2, name: 'Samsung Galaxy' },
        { id: 3, name: 'Nokia' },
        { id: 4, name: 'iPhone Charger' },
        { id: 5, name: 'Samsung Charger' },
        { id: 6, name: 'Nokia Charger' },
    ]);

    const [rightItems, setRightItems] = useState([]);

    const handleDragStart = (e, item, source) => {
        e.dataTransfer.setData('application/json', JSON.stringify({ item, source }));
    };

    const handleDrop = (e, target) => {
        e.preventDefault();
        const { item, source } = JSON.parse(e.dataTransfer.getData('application/json'));
        if (source === target) return;

        if (source === 'left') {
            setLeftItems((prev) => prev.filter((i) => i.id !== item.id));
            setRightItems((prev) => [...prev, item]);
        } else {
            setRightItems((prev) => prev.filter((i) => i.id !== item.id));
            setLeftItems((prev) => [...prev, item]);
        }
    };

    const allowDrop = (e) => e.preventDefault();

    const buttonStyle = (id) => ({
        backgroundColor: activeDemo === id ? '#ffc000' : '#5b9bd5',
        color: '#0000ff',
        fontSize: '1.5em',
    });

    const demos = [
        { id: 1, title: 'Demo 1: Address Autofill', body: <p>Refer to main page.</p> },
        { id: 2, title: 'Demo 2: Drag & Drop', body:
            <div style={{display: 'flex', gap: '20px', padding: '20px'}}>
                <DropZone title='Available' items={leftItems} zone='left'
                    onDrop={handleDrop} onDragOver={allowDrop} onDragStart={handleDragStart} />
                <DropZone title='Selected' items={rightItems} zone='right'
                    onDrop={handleDrop} onDragOver={allowDrop} onDragStart={handleDragStart} />
            </div> },
        { id: 3, title: 'Demo 3: Filter Bookings', body: <p>Refer to the bookings page after submitting a sucessful booking.</p> },b
    ];

    // component ui: html rendering
    return(
        <>
            <div className='container-fluid p-3' style={{minHeight: '60vh'}}>
                <div className='row'>
                    <div className='col-12 col-lg-2'>
                        <div className='row g-2'>
                            {demos.map((demo) => (
                                <div className='col-6 col-lg-12' key={demo.id}>
                                    <button type='button' className='btn rounded-0 py-2'
                                        style={buttonStyle(demo.id)}
                                        aria-pressed={activeDemo === demo.id}
                                        onClick={() => setActiveDemo(demo.id)}>
                                        {demo.title}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className='col-12 col-lg-10 mt-3 mt-lg-0'>
                        <div className='p-3 h-100'
                            style={{minHeight: '60vh', backgroundColor: '#fbe5d6', border: '2px solid #2e75b6'}}>
                                {demos
                                .find((demo) => demo.id  === activeDemo).body}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

function DropZone({ title, items, zone, onDrop, onDragOver, onDragStart }) {
    return (
        <div onDrop={(e) => onDrop(e, zone)} onDragOver={onDragOver}
            style={{flex: 1, minHeight: '300px', borderRadius: '8px', padding: '16px', background: '#f8f9fa'}}>
            <h3>{title}</h3>
            {items.map((item) => (
                <div key={item.id} draggable onDragStart={(e) => onDragStart(e, item, zone)}
                    style={{padding: '10px', marginBottom: '8px', background: 'white', border: '1px solid #ddd', borderRadius: '4px', cursor: 'grab'}}>
                    {item.name}
                </div>
            ))}
        </div>
    );
}

export default AdvancedJS