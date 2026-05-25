import Navbar from '../components/Navbar'

function Dashboard() {
  const user = JSON.parse(localStorage.getItem('loggedInUser'))

  return (
    <>
      <Navbar />

      <div className='dashboard'>
        <div className='dashboard-card'>
          <h1>Hello, {user?.name}</h1>
          <p>Welcome to your premium dashboard.</p>

          <div className='dashboard-grid'>
            <div className='box'>
              <h2>Projects</h2>
              <p>12</p>
            </div>

            <div className='box'>
              <h2>Tasks</h2>
              <p>28</p>
            </div>

            <div className='box'>
              <h2>Messages</h2>
              <p>5</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Dashboard