import {Link} from 'react-router-dom'
import {FaStar} from 'react-icons/fa'
import './index.css'

const JobItem = props => {
  const {details} = props
  const {
    id,
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = details

  return (
    <Link to={`/jobs/${id}`} className="route-link">
      <li className="job-item">
        <>
          <div className="job-profile">
            <img
              src={companyLogoUrl}
              alt="company logo"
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

              <p>{employmentType}</p>
            </div>
            <p>{packagePerAnnum}</p>
          </div>
        </>
        <hr />

        <div className="description">
          <h1>Description</h1>
          <p>{jobDescription}</p>
        </div>
      </li>
    </Link>
  )
}

export default JobItem
