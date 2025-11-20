import {Link} from 'react-router-dom'
import './index.css'

import Header from '../Header'

const Home = props => {
  const onFindJobs = () => {
    const {history} = props
    history.replace('/jobs')
  }

  return (
    <>
      <Header />
      <div className="home-bg-container">
        <h1 className="home-header">Find The Job That Fits Your Life</h1>
        <p>
          Millions of people are searching for jobs,salary,information,company
          reviews.Find the job that fits your abilities and potential.
        </p>
        <Link to="/jobs">
          <button type="button" className="find-button" onClick={onFindJobs}>
            Find Jobs
          </button>
        </Link>
      </div>
    </>
  )
}

export default Home
