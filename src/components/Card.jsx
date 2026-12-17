import React from 'react'
import axios from 'axios';
import { useState, useEffect } from 'react';

const Card = () => {
    const [images, setImages] = useState([]);

    const [index, setIndex] = useState(1);
    const getData = async () => {
        const API = `https://picsum.photos/v2/list?page=${index}&limit=15`;
        const response = await axios.get(API);
        setImages(response.data);
    };
    useEffect(() => {
        getData()
    }, [index])

    return (
        <div className="min-h-screen bg-[#09090b] text-zinc-100 selection:bg-amber-400/20 selection:text-amber-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
                <h1 className='text-white text-3xl font-bold text-center pb-10'>Image Gallery</h1>
                <div className="flex items-center justify-between sm:justify-center gap-3 sm:gap-5 mb-8 sm:mb-10 bg-zinc-900/70 backdrop-blur-md border border-white/10 rounded-2xl p-2.5 sm:w-fit sm:mx-auto shadow-xl sticky top-4 z-20">
                    <button
                        className="bg-zinc-800/90 hover:bg-zinc-700 text-zinc-100 border border-white/10 rounded-xl px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium tracking-wide active:scale-95 transition-all duration-150 cursor-pointer"
                        onClick={() => {
                            setIndex(prev => prev - 1);
                        }}>
                        Prev
                    </button>
                    <span className="px-4 py-1.5 rounded-xl bg-black/60 border border-white/10 text-amber-300 text-xs sm:text-sm font-semibold tracking-wider tabular-nums">
                        Page {index}
                    </span>
                    <button
                        className="bg-amber-400 hover:bg-amber-300 text-zinc-950 rounded-xl px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold tracking-wide active:scale-95 transition-all duration-150 cursor-pointer shadow-md shadow-amber-400/10"
                        onClick={() => {
                            setIndex(prev => prev + 1)
                        }}>
                        Next
                    </button>
                </div>

                {/* Moved the grid here so React renders it when `images` updates */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 sm:gap-6">
                    {images.map((item) => (
                        <div
                            className="group relative flex flex-col bg-zinc-900/80 border border-white/10 hover:border-amber-300/40 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-black/60 transition-all duration-300"
                            key={item.id}>
                            <a href={item.url} target='_blank' rel='noreferrer' className="flex flex-col h-full">
                                <div className="relative overflow-hidden bg-zinc-950 aspect-[4/3]">
                                    <img
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                        src={item.download_url}
                                        alt={item.author}
                                    />
                                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-sm border border-white/10 text-[11px] font-medium text-zinc-200 tabular-nums">
                                        #{item.id}
                                    </span>
                                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-zinc-950/75 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
                                </div>
                                <div className="flex flex-col justify-between gap-2 px-3.5 py-3 border-t border-white/5 bg-zinc-900/95 flex-1">
                                    <h3 className="text-xs sm:text-sm font-medium text-zinc-100 group-hover:text-amber-200 truncate transition-colors">
                                        {item.author}
                                    </h3>
                                    <div className="flex items-center justify-between text-[11px] text-zinc-400 tabular-nums">
                                        <span>{item.width} × {item.height}</span>
                                        <span className="text-amber-300/80 group-hover:text-amber-300 transition-colors">
                                            Open ↗
                                        </span>
                                    </div>
                                </div>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Card;
