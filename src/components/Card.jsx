import React from 'react'

const Card = (props) => {
    console.log(props.user);
    
    return (
        <div  className='card'>

            <h1><span>Name</span>:  {props.user.name}</h1>
            <h4><span>username</span>:  {props.user.username}</h4>
            <h4><span>Company</span>: {props.user.company.name}</h4>

            <h4><span>Email</span>: {props.user.email}</h4>
            <h4><span>Address</span>: {props.user.address.city}</h4>
            <p><span>Phone</span>:  {props.user.phone}</p>
        </div>

    )
}

export default Card