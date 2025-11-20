import {Component} from 'react'
import Cookies from 'js-cookie'
import {BsSearch} from 'react-icons/bs'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import JobItem from '../JobItem'
import './index.css'
import Menu from '../Menu'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

class Jobs extends Component {
  state = {
    searchInput: '',
    selectedEmployment: [],
    packageDetails: '',
    fetchedJobs: '',
    fetchStatus: 'IN PROGRESS',
    profileDetails: '',
    searchValue: '',
  }

  componentDidMount() {
    this.getJobs()
  }

  getJobs = async () => {
    const {searchValue, selectedEmployment, packageDetails} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const selectedType = selectedEmployment.join(',')
    const url = `https://apis.ccbp.in/jobs?employment_type=${selectedType}&minimum_package=${packageDetails}&search=${searchValue}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      const updatedData = data.jobs.map(eachJob => ({
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        id: eachJob.id,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        packagePerAnnum: eachJob.package_per_annum,
        rating: eachJob.rating,
        title: eachJob.title,
      }))

      this.setState({
        fetchedJobs: updatedData,
        fetchStatus: 'SUCCESS',
      })
    } else {
      this.setState({
        fetchStatus: 'FAILURE',
      })
    }
  }

  onClickEmployment = id => {
    console.log(id)
    this.setState(
      prevState => ({
        selectedEmployment: [...prevState.selectedEmployment, id],
      }),
      this.getJobs,
    )
  }

  onClickedSalary = value => {
    console.log(value)
    this.setState(
      {
        packageDetails: value,
      },
      this.getJobs,
    )
  }

  onClickSearch = () => {
    const {searchInput} = this.state
    this.setState(
      {
        searchValue: searchInput,
      },
      this.getJobs,
    )
  }

  onSearch = event => {
    this.setState({
      searchInput: event.target.value,
    })
  }

  renderSuccessView = () => {
    const {fetchedJobs} = this.state
    console.log(fetchedJobs.length)

    return (
      <>
        {fetchedJobs.length === 0 ? (
          <div className="not-found">
            <img
              src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
              
              alt="no jobs"
            />
            <h1>No Jobs Found</h1>
            <p>We could not find any jobs. Try other filters</p>
          </div>
        ) : (
          <ul className="job-list-container">
            {fetchedJobs.map(eachJob => (
              <JobItem key={eachJob.id} details={eachJob} />
            ))}
          </ul>
        )}
      </>
    )
  }

  renderFailureView = () => (
    <div className="not-found">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-image"
      />
      <h1>Oops Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" className="retry" onClick={() => this.getJobs()}>
        Retry
      </button>
    </div>
  )

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderView = () => {
    const {fetchStatus} = this.state

    switch (fetchStatus) {
      case 'SUCCESS':
        return this.renderSuccessView()
      case 'FAILURE':
        return this.renderFailureView()
      case 'IN PROGRESS':
        return this.renderLoader()
      default:
        return null
    }
  }

  render() {
    const {searchInput} = this.state

    console.log(employmentTypesList)
    return (
      <>
        <Header />
        <div className="job-Main-container">
          <Menu
            employmentTypesList={employmentTypesList}
            salaryRangesList={salaryRangesList}
            onClickEmployment={this.onClickEmployment}
            onClickedSalary={this.onClickedSalary}
          />
          <div className="job-container">
            <div className="input-container">
              <input
                type="search"
                placeholder="Search"
                onChange={this.onSearch}
                value={searchInput}
                className="input-bar"
              />
              <button
                type="button"
                onClick={this.onClickSearch}
                className="search-button"
                data-testid="searchButton"
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            {this.renderView()}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
