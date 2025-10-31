import React from "react";


const Square =(props)=>{
    return(
        <div onClick={props.onClick} style={{border: "2px solid lightblue",height:"100px",width:"100%",
            display:"flex",
            justifyContent:"center",
            alignItems:"center",
        }} className="square">
            <h5 style={{color:"rgb(30, 225, 225)"}}>{props.value}</h5>
        </div>
    );
};

export default Square;