import React from 'react'

export default function Home({ appName }) {
    return (
        <div className="p-10 text-center">
            <h1 className="text-3xl font-bold">Welcome to {appName}</h1>
        </div>
    )
}
