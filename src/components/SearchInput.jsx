import React from 'react'
import { useState } from 'react'

const SearchInput = () => {
const [search, setSearch] = useState("");

const student = ["Neha","Aniket","Sayali","Mona","Pooja","Kavita","Anita"];

const filtered = student.filter(student => student.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
        <input className='form-control mt-5'
        placeholder='Search Student'
        value={search}
        onChange={(e) => setSearch(e.target.value)}/>
        {filtered.map((student, index) => (
            <p key={index}>{student}</p>
        )
        )}
    </div>
  )
}

export default SearchInput