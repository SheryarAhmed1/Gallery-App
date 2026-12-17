import React from 'react'
import axios from 'axios';
import { useState } from 'react';

const Card = () => {
    const [images, setImages] = useState([]);
    const getData = async () => {

        const API = 'https://picsum.photos/v2/list?page=3&limit=20';
        const response = await axios.get(API);
        console.log(response.data);

        setImages(response.data);
    }
    return (
        <div>
            <button
                className='bg-blue-500 text-white rounded px-3 m-5 active:scale-97 '
                onClick={getData}>
                Fetch Data
            </button>
            <div className='grid grid-cols-5 gap-4 p-5 '>
                {images.map((item) => (
                    <div
                        className='bg-white h-46 w-52 py-3 rounded-xl'
                        key={item.id} >
                        <a href={item.url} target='_blank'>
                            <img
                                className='w-full h-full rounded bg-cover hover:scale-101'
                                src={item.download_url} alt={item.author} />
                            <h3 className='text-sm font-semibold p-1 text-center'>Author: {item.author}</h3>
                        </a>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default Card
