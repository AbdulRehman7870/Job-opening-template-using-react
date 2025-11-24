import React from 'react';

import Cards from './components/Cards'

const App = () => {

  const jobOpenings = [
  {
    companyLogo: "https://www.pngall.com/wp-content/uploads/15/Amazon-Smile-A-Logo.png",
    companyName: "Amazon",
    postedAgo: "5 days ago",
    jobTitle: "Senior UI/UX Designer",
    employmentType: "Part Time",
    jobLevel: "Senior Level",
    rate: "$120/hr",
    location: "Mumbai, India",
    saveStatus: false,
    applyButtonText: "Apply Now"
  },
  {
    companyLogo: "https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/google-color.png",
    companyName: "Google",
    postedAgo: "2 days ago",
    jobTitle: "Frontend Developer",
    employmentType: "Full Time",
    jobLevel: "Mid Level",
    rate: "$150/hr",
    location: "Bangalore, India",
    saveStatus: true,
    applyButtonText: "Apply Now"
  },
  {
    companyLogo: "https://img.icons8.com/?size=80&id=wA5rN96FVDtq&format=png",
    companyName: "Meta",
    postedAgo: "1 day ago",
    jobTitle: "Product Designer",
    employmentType: "Part Time",
    jobLevel: "Entry Level",
    rate: "$90/hr",
    location: "Hyderabad, India",
    saveStatus: false,
    applyButtonText: "Apply Now"
  },
  {
    companyLogo: "https://img.icons8.com/?size=48&id=34784&format=png",
    companyName: "Tesla",
    postedAgo: "7 days ago",
    jobTitle: "Full Stack Engineer",
    employmentType: "Full Time",
    jobLevel: "Senior Level",
    rate: "$180/hr",
    location: "Delhi, India",
    saveStatus: false,
    applyButtonText: "Apply Now"
  },
  {
    companyLogo: "https://images.seeklogo.com/logo-png/15/1/apple-logo-png_seeklogo-158010.png",
    companyName: "Apple",
    postedAgo: "3 days ago",
    jobTitle: "iOS Developer",
    employmentType: "Contract",
    jobLevel: "Mid Level",
    rate: "$140/hr",
    location: "Pune, India",
    saveStatus: true,
    applyButtonText: "Apply Now"
  },
  {
    companyLogo: "https://img.icons8.com/?size=80&id=GJ1x26ZmfZ96&format=png",
    companyName: "Netflix",
    postedAgo: "6 days ago",
    jobTitle: "Backend Developer",
    employmentType: "Full Time",
    jobLevel: "Senior Level",
    rate: "$160/hr",
    location: "Chennai, India",
    saveStatus: false,
    applyButtonText: "Apply Now"
  },
  {
    companyLogo: "https://www.freepnglogos.com/uploads/photoshop-png-logo/adobe-photoshop-png-logo-pictures-17.png",
    companyName: "Adobe",
    postedAgo: "4 days ago",
    jobTitle: "Graphic Designer",
    employmentType: "Part Time",
    jobLevel: "Entry Level",
    rate: "$70/hr",
    location: "Kolkata, India",
    saveStatus: true,
    applyButtonText: "Apply Now"
  },
  {
    companyLogo: "https://img.icons8.com/?size=48&id=YJfJ0JM5Imsj&format=png",
    companyName: "Microsoft",
    postedAgo: "1 week ago",
    jobTitle: "Cloud Engineer",
    employmentType: "Full Time",
    jobLevel: "Mid Level",
    rate: "$170/hr",
    location: "Noida, India",
    saveStatus: false,
    applyButtonText: "Apply Now"
  },
  {
    companyLogo: "https://www.freepnglogos.com/uploads/spotify-logo-png/spotify-icon-marilyn-scott-0.png",
    companyName: "Spotify",
    postedAgo: "8 days ago",
    jobTitle: "Data Analyst",
    employmentType: "Contract",
    jobLevel: "Mid Level",
    rate: "$110/hr",
    location: "Ahmedabad, India",
    saveStatus: false,
    applyButtonText: "Apply Now"
  },
  {
    companyLogo: "https://images.seeklogo.com/logo-png/12/1/samsung-logo-png_seeklogo-122019.png",
    companyName: "Samsung",
    postedAgo: "9 days ago",
    jobTitle: "QA Engineer",
    employmentType: "Full Time",
    jobLevel: "Entry Level",
    rate: "$80/hr",
    location: "Surat, India",
    saveStatus: true,
    applyButtonText: "Apply Now"
  }
];


  return (
    <div className='parent'>

      {jobOpenings.map(function(elem , key)
      {
        
          return <Cards company={elem.companyName} logo={elem.companyLogo} post={elem.postedAgo} title={elem.jobTitle} type={elem.employmentType} level={elem.jobLevel} rate={elem.rate} location={elem.location} />
        
      })}

      
    </div>
  )
}

export default App