import React from "react"

const Home = () => {
    return (
        <div className="w-full px-5 min-h-[calc(100vh-60px)]">
            <div className="w-full grid grid-cols-5 gap-3 my-4">
                <div className="w-full flex-2">
                    <label htmlFor="">Book Name</label>
                    <input type="text" placeholder="Book Name" className="w-full border-2 border-gray-300 text-gray-800  rounded-sm outline-none h-8 px-2"/>
                </div>
                <div className="w-full flex-2">
                    <label htmlFor="">Book Title</label>
                    <input type="text" placeholder="Book Title" className="w-full border-2 border-gray-300 text-gray-800  rounded-sm outline-none h-8 px-2"/>
                </div>
                <div className="w-full flex-2">
                    <label htmlFor="">Author</label>
                    <input type="text" placeholder="Author" className="w-full border-2 border-gray-300 text-gray-800  rounded-sm outline-none h-8 px-2"/>
                </div>
                <div className="w-full flex-2">
                    <label htmlFor="">Selling Price</label>
                    <input type="text" placeholder="Selling Price" className="w-full border-2 border-gray-300 text-gray-800  rounded-sm outline-none h-8 px-2"/>
                </div>
                <div className="w-full flex-2">
                    <label htmlFor="">Publish Date</label>
                    <input type="date" placeholder="Publish Date" className="w-full border-2 border-gray-300 text-gray-800  rounded-sm outline-none h-8 px-2"/>
                </div>
            </div>
            <div className="w-full flex justify-end">
                <button className="bg-blue-600 text-white h-9 w-22 rounded-md hover:bg-blue-700">SUBMIT</button>
            </div>
        </div>
    )
};

export default Home;
