import React from 'react';
import "./About.css";
import aboutImg from "../../images/about.jpeg";

const About = () => {
  return (
    <section className='about'>
      <div className='container'>
        <div className='section-title'>
          <h2>About</h2>
        </div>

        <div className='about-content grid'>
          <div className='about-img'>
            <img src = {aboutImg} alt = "" />
          </div>
          <div className='about-text'>
            <h2 className='about-title fs-26 ls-1'>About Book Finder</h2>
            <p className='fs-17'>Book Finder is a web application designed to help readers easily discover books from a wide range of categories. 
The purpose of this project is to provide a simple, clean, and user-friendly platform where anyone can search for books 
by entering a title, author, or keyword. The application uses the Open Library API to fetch real-time data and display 
essential details such as the book cover, title, author name, and year of publication.</p>
            <p className='fs-17'>The idea behind Book Finder is to make the book searching process effortless and accessible for all readers. 
Whether you are a student, a researcher, or simply someone who enjoys reading, this platform helps you 
explore the world of books quickly and effectively.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About