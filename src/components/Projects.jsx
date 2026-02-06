import React from 'react'

const projects = [
  {id:1,title:'Modern 3BHK in Pune',img:'/images/image1.jpg'},
  {id:2,title:'Villa-style Home in Aurangabad',img:'/images/image2.jpg'},
  {id:3,title:'Duplex Home for Joint Family',img:'/images/image4.jpg'}
]

export default function Projects(){
  return (
    <section className="projects" id="projects">
      <h2 style={{marginTop:12}}>Our Projects</h2>
      <div className="projects-grid">
        {projects.map(p=> (
          <article className="project" key={p.id}>
            <img src={p.img} alt={p.title} />
            <div className="meta">
              <h3 style={{margin:0}}>{p.title}</h3>
              <p style={{margin:'8px 0 0',color:'#64748b'}}>Beautifully executed projects with attention to detail.</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
