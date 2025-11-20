import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import './index.css'

class Menu extends Component {
  state = {fetchStatus: 'IN PROGRESS', profileDetails: {}}

  componentDidMount() {
    this.getProfile()
  }

  getProfile = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/profile'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok) {
      const updatedData = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }
      this.setState({
        profileDetails: updatedData,
        fetchStatus: 'SUCCESS',
      })
    } else {
      this.setState({
        fetchStatus: 'FAILURE',
      })
    }
  }

  renderSuccess = () => {
    const {profileDetails} = this.state
    const {name, profileImageUrl, shortBio} = profileDetails
    console.log(profileDetails)
    return (
      <div className="profile-container">
        <img src={profileImageUrl} alt="profile" className="profile-image" />
        <h1 className="profile-header">{name}</h1>
        <p>{shortBio}</p>
      </div>
    )
  }

  renderFailure = () => (
    <div className="failure-view">
      <button type="button" className="retry" onClick={() => this.getProfile()}>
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
      case 'IN PROGRESS':
        return this.renderLoader()
      case 'SUCCESS':
        return this.renderSuccess()
      case 'FAILURE':
        return this.renderFailure()
      default:
        return null
    }
  }

  onChecked = event => {
    const {onClickEmployment} = this.props

    onClickEmployment(event.target.value)
  }

  onChangeSalary = event => {
    const {onClickedSalary} = this.props

    onClickedSalary(event.target.value)
  }

  render() {
    const {employmentTypesList, salaryRangesList} = this.props
    console.log(employmentTypesList)
    return (
      <div className="menu-container">
        {this.renderView()}
        <hr />
        <h1>Type of Employment</h1>
        <ul className="employment-list">
          {employmentTypesList.map(eachEmployment => (
            <li key={eachEmployment.employmentTypeId}>
              <input
                type="checkbox"
                id={eachEmployment.employmentTypeId}
                className="checkbox"
                onChange={this.onChecked}
                value={eachEmployment.employmentTypeId}
              />
              <label htmlFor={eachEmployment.employmentTypeId}>
                {eachEmployment.label}
              </label>
            </li>
          ))}
        </ul>
        <hr />
        <h1>Salary Range</h1>
        <ul className="employment-list">
          {salaryRangesList.map(eachSalary => (
            <li key={eachSalary.salaryRangeId}>
              <input
                type="radio"
                name="salary"
                id={eachSalary.salaryRangeId}
                value={eachSalary.salaryRangeId}
                onChange={this.onChangeSalary}
              />
              <label htmlFor={eachSalary.salaryRangeId}>
                {eachSalary.label}
              </label>
            </li>
          ))}
        </ul>
      </div>
    )
  }
}

export default Menu
