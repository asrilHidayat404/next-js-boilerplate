"use client"
import axios from 'axios'
import React, { FormEvent } from 'react'

const History = () => {
    const handleSumbit = async (e: FormEvent) => {
        e.preventDefault()
        const res = await axios.post("/api/history");
        if (res.status == 200) {
            window.location.href = "/dashboard/history"
        }
    }
  return (
    <div>
        <form onSubmit={handleSumbit}>
            <button type='submit'>Test</button>
        </form>
    </div>
  )
}

export default History