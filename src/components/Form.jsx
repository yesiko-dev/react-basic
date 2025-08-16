import React, { useState } from "react";

const Form = () => {
    const [items, setItems] = useState([]);
    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [stock, setStock] = useState(0);
    const [price, setPrice] = useState(0);
    const [image, setImage] = useState(null);

    const submitHandler = (e) => {
        e.preventDefault();
        setItems([...items, {
            name,
            category,
            stock,
            price,
            image,
        }])
        console.log("Submit", {
            name,
            category,
            stock,
            price,
            image,
        });
    };
    
    return (
        <div>
            <form onSubmit={submitHandler}>
                <div>
                    <small>Name</small>
                    <input type="text" onChange={(e) => setName(e.target.value)}></input>
                </div>
                <div>
                    <small>Category</small>
                    <input type="text"
                    onChange={(e) => setCategory(e.target.value)}></input>
                </div>
                <div>
                    <small>Stock</small>
                    <input type="text" onChange={(e) => setStock(e.target.value)}></input>
                </div>
                <div>
                    <small>Price</small>
                    <input type="text" onChange={(e) => setPrice(e.target.value)}></input>
                </div>
                <div>
                    <small>Image</small>
                    <input type="text" onChange={(e) => setImage(e.target.value)}></input>
                </div>
                <input type="submit" value="submit"></input>
            </form>

            <div>
                <table cellSpacing={0} border={1}>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Stock</th>
                            <th>Price</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.length > 0 ? (
                            items.map(items => {
                                return (
                                    <tr>
                                        <td>{items.id}</td>
                                        <td>{items.name}</td>
                                        <td>{items.category}</td>
                                        <td>{items.price}</td>
                                        <td>{items.stock}</td>
                                        <td>---</td>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <p>theres no data</p>
                            </tr>
                        
                        )} 
                    
                        
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Form;