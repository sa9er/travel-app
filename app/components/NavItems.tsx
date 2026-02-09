import { Link, NavLink } from "react-router"
import { sidebarItems } from "~/constants"
import { cn } from "~/lib/utils"

const NavItems = ({handleClick} : { handleClick?: () => void }) => {
    const user = {
        name: "John Doe",
        email: "contact@trivio.com",
        imgUrl: "/assets/images/david.webp"
    }
    return (
        <section className="nav-items">
            <Link to="/" className="link-logo">
                <img src="/assets/icons/logo.svg" alt="Travel website logo - link to homepage" className="size-7.5" />
                <h1>Trivio</h1>
            </Link>
            <div className="container">
                <nav className="">
                    {sidebarItems.map(({ id, href, icon, label }) => (
                        <NavLink key={id} to={href} >
                            {({ isActive }: { isActive: boolean }) => (
                                <div className={cn("group nav-item", {
                                    'bg-primary-100 !text-white': isActive,
                                })} onClick={handleClick}>
                                    <img
                                        src={icon}
                                        alt={label}
                                        className={`group-hover:brightness-0 size-0
                                            group-hover:invert ${isActive ? "brightness-0 invert" : "text-dark-200"}`}
                                    />
                                    {label}
                                </div>
                            )}
                        </NavLink>
                    ))}
                </nav>
                <footer className="nav-footer">
                    <img src={user?.imgUrl || '/assets/images/david.webp'} alt={user?.name || "David"} />
                    <article>
                        <h2>{user?.name}</h2>
                        <p>{user?.email}</p>

                        <button
                            onClick={() => {
                                console.log('logout')
                            }}
                            className="cursor-pointer"
                        >
                            <img
                                src="/assets/icons/logout.svg"
                                alt="Logout"
                                className="size-6"
                            />
                        </button>
                    </article>
                </footer>
            </div>
        </section>
    )
}

export default NavItems