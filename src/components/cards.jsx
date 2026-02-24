import React from 'react'

const Card = (props) => {
  return (
    <div className='cards'>
        {/* card */}
<div className='card'>
    {/* top */}
<div className='top'>
    <img src={props.image} alt="Google logo" />
    <h1>{props.company}</h1>
</div>
{/* Center*/}
<div className='center'>
    <h3>{props.role}</h3>
    <div>
        <p>{props.type}</p>
    </div>
</div>

{/* bottom */}
<div>
    <div className='bottom'>
        <div className='locprice'>
            <p>{props.salary}</p>
            <p>{props.location}</p>
        </div>
        <button>Apply Now</button>
    </div>
</div>
</div>

    </div>
  )
}

export default Card