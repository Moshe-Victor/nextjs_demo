import React, {ReactNode} from 'react'

const Layout = ({children} : {children : React.ReactNode}) => {
    return (
        <div>
            <p>Dashboard Navbar</p>
            {children}
        </div>
    )
}
export default Layout
