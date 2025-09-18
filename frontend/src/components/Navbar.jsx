import React from 'react'

const Navbar = () => {
  return (
     <nav className="bg-blue-600 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-white-600">Last Project</div>
<ul className="flex space-x-8 text-gray-700 font-medium">
          <li className="hover:text-white cursor-pointer">Home</li>
          <li className="hover:text-white cursor-pointer">About</li>
          <li className="hover:text-white cursor-pointer">Services</li>
          <li className="hover:text-white cursor-pointer">Features</li>
          <li className="hover:text-white cursor-pointer">Contact</li>
        </ul>
      </div>
</nav>

  )
}

export default Navbar


