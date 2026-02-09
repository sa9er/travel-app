import { SidebarComponent } from "@syncfusion/ej2-react-navigations"
import { Link } from "react-router"
import NavItems from "./NavItems";

const MobileSidebar = () => {
    
    let sidebar: SidebarComponent;

    const toggleSidebar = () => {
        sidebar?.toggle()
    }
    return (
        <div className="mobile-sidebar wrapper">
            <header>
                <Link to="/" className="/assets/icons/logo.svg">
                    <img
                        src="/assets/icons/logo.svg"
                        alt="Travel website logo - link to homepage"
                        className="size-7.5"
                    />
                    <h1>Trivio</h1>
                </Link>
                {/*// @ts-ignore*/}
                <button onClick={() => toggleSidebar()} className="lg:hidden">

                <img src="/assets/icons/menu.svg" alt="Menu icon"
                    className="size-7" />
                </button>
            </header>
            <SidebarComponent
                /*// @ts-ignore*/
                width={270}
                /*// @ts-ignore*/
                ref={(Sidebar) => sidebar = Sidebar}
                created={() => sidebar.hide()}
                closeOnDocumentClick={true}
                showBackdrop={true}
                type="over"
            >
                <NavItems handleClick={toggleSidebar}/>
            </SidebarComponent>
        </div>
    )
}

export default MobileSidebar