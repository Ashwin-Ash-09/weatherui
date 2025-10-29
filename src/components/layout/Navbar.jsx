import React from 'react';
import { motion } from 'framer-motion';
import SearchBar from './search/SearchBar';

const Navbar = ({ onSearch }) => {
  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-20 bg-transparent p-4 flex justify-center items-center"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <SearchBar onSearch={onSearch} />
    </motion.nav>
  );
};

export default Navbar;
