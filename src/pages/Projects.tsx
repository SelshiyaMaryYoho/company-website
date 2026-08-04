import React from 'react'
import Categories from '../components/projects/Categories'
import ProjectGrid from '../components/projects/ProjectGrid'
import ProjectTechnologies from '../components/projects/ProjectTechnologies'

const Projects = () => {
  return (
   <div>
     <Categories />
     <ProjectGrid />
     <ProjectTechnologies />
   </div>  
  
    
  )
}

export default Projects