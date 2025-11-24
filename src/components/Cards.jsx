import React from 'react'
import { Bookmark } from 'lucide-react';

const Cards = (props) => {
  return (

    <div className="card">
        <div className="top">
          <div><img src={props.logo} alt="" /></div>

          <span><button>Save <Bookmark size={15} strokeWidth={1.5} /></button></span>
        </div>

        <div className="center">
          <h3>{props.company} <span>{props.post}</span></h3>
          <h2>{props.title}</h2>
          <div>
            <h4>{props.type}</h4>
            <h4>{props.level}</h4>
          </div>
        </div>

        <div className='border'>
        </div>


        <div className="bottom">
              <div>
              <h3>{props.rate}</h3>
              <p>{props.location}</p>
          </div>

           <div><button>Apply Now</button></div>
        </div>

      </div>

  )
}

export default Cards