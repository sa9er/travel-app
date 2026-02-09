import { Header } from "~/components"

const allUsers = () => {
    const user = {
        name: 'John Doe'
    }
    return (
        <main className="dashboard wrapper">
            <Header 
                title={`Welcome ${user?.name ?? 'Guest'} `}
                description="check on current users in real time"
            />
                All Users Page Contents
        </main>
    )
}

export default allUsers