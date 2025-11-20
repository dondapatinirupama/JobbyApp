import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {FaStar} from 'react-icons/fa'
import Header from '../Header'
import './index.css'

class JobItemDetails extends Component {
  state = {fetchStatus: 'IN PROGRESS', fetchedJob: {}}

  componentDidMount() {
    this.getJob()
  }

  getJob = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    console.log(id)
    const url = `https://apis.ccbp.in/jobs/${id}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    console.log(response)
    const data = await response.json()
    console.log(data)
    if (response.ok) {
      const updatedData = {
        jobDetails: {
          companyLogoUrl: data.job_details.company_logo_url,
          companyWebsiteUrl: data.job_details.company_website_url,
          employmentType: data.job_details.employment_type,
          id: data.job_details.id,
          jobDescription: data.job_details.job_description,
          skills: data.job_details.skills.map(eachSkill => ({
            imageUrl: eachSkill.image_url,
            name: eachSkill.name,
          })),
          title: data.job_details.title,
          lifeAtCompany: {
            description: data.job_details.life_at_company.description,
            imageUrl: data.job_details.life_at_company.image_url,
          },
          location: data.job_details.location,
          packagePerAnnum: data.job_details.package_per_annum,
          rating: data.job_details.rating,
        },
        similarJobs: data.similar_jobs.map(eachJob => ({
          companyLogoUrl: eachJob.company_logo_url,
          employmentType: eachJob.employment_type,
          id: eachJob.id,
          jobDescription: eachJob.job_description,
          location: eachJob.location,
          packagePerAnnum: eachJob.package_per_annum,
          rating: eachJob.rating,
          title: eachJob.title,
        })),
      }

      this.setState({
        fetchStatus: 'SUCCESS',
        fetchedJob: updatedData,
      })
    } else {
      this.setState({
        fetchStatus: 'FAILURE',
      })
    }
  }

  renderSuccessView = () => {
    const {fetchedJob} = this.state
    const {jobDetails, similarJobs} = fetchedJob
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      title,
      id,
      jobDescription,
      skills,
      lifeAtCompany,
      location,
      packagePerAnnum,
      rating,
    } = jobDetails
    return (
      <>
        <div className="job-details">
          <div className="job-profile">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              className="company-logo"
            />
            <div className="profile">
              <h1>{title}</h1>
              <div className="rating">
                <FaStar className="star" />
                <p className="rating">{rating}</p>
              </div>
            </div>
          </div>
          <div className="details">
            <div className="location-employement">
              <p>{location}</p>

              <p className="employment-type">{employmentType}</p>
            </div>
            <p>{packagePerAnnum}</p>
          </div>
          <hr />

          <button type="button" className="visit-button">
            <a href={companyWebsiteUrl}>Visit</a>
          </button>

          <div className="description">
            <h1>Description</h1>
            <p>{jobDescription}</p>
          </div>
          <h1>Skills</h1>
          <ul className="skill-list">
            {skills.map(eachSkill => (
              <li key={eachSkill.name} className="list">
                <img
                  src={eachSkill.imageUrl}
                  alt={eachSkill.name}
                  className="skill-image"
                />
                <p>{eachSkill.name}</p>
              </li>
            ))}
          </ul>

          <div className="life-at-company-conatiner">
            <div>
              <h1>Life at Company</h1>
              <p className="life-description">{lifeAtCompany.description}</p>
            </div>
            <img
              src={lifeAtCompany.imageUrl}
              alt="life at company"
              className="life-image"
            />
          </div>
        </div>
        <h1>Similar Jobs</h1>
        <ul className="similar-job-list">
          {similarJobs.map(eachJob => (
            <li key={eachJob.id} className="similar-list">
              <div className="job-profile">
                <img
                  src={eachJob.companyLogoUrl}
                  alt="similar job company logo"
                  className="company-logo"
                />
                <div className="profile">
                  <h1>{eachJob.title}</h1>
                  <div className="rating">
                    <FaStar className="star" />
                    <p className="rating">{eachJob.rating}</p>
                  </div>
                </div>
              </div>
              <div className="details">
                <div className="location-employement">
                  <p>{eachJob.location}</p>

                  <p className="employment-type">{eachJob.employmentType}</p>
                </div>
              </div>
              <div className="description">
                <h1>Description</h1>
                <p>{eachJob.jobDescription}</p>
              </div>
            </li>
          ))}
        </ul>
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
      <button type="button" className="retry" onClick={() => this.getJob()}>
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
    console.log(fetchStatus)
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
    return (
      <>
        <Header />
        <div className="main-container">{this.renderView()}</div>
      </>
    )
  }
}

export default JobItemDetails
