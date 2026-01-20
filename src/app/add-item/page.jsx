'use client'


export default function AddItem() {
    const handleSubmit = async () => {
        await fetch('http://localhost:5000/items', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'New Item', price: 100 })
        })
        alert('Item Added')
    }


    return <button onClick={handleSubmit}>Add Item</button>
}