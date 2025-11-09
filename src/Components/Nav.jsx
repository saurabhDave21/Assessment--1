import React from 'react'

const Nav = ({setPurchaseOrder,PurchaseOrder}) => {
    return (
        <div>
          
            <div className='w-100 p-2' style={{ backgroundColor: '#f9f9f9', display: "flex", justifyContent: "flex-start",position:"fixed",zIndex:"99" }}>

                {/*Nav Section*/}
                <div style={{ display: "flex", alignItems: "center", gap: "2px", cursor: "pointer" }} onClick={()=>setPurchaseOrder(!PurchaseOrder)}>
                    <i className="ri-arrow-left-s-line"  style={{ fontSize: "28px",color: "orange"}}></i>
                    <p style={{ fontWeight:400,fontSize: "19px",marginTop:"10px" }}>Purchase Order | New</p>
                </div>
                
            </div>
        </div>
    )
}

export default Nav
