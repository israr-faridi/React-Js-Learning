import Card from "./components/Card"



const App = () => {
  const jobOpening = [
    {
      "brandLogo": "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
      "companyName": "Microsoft",
      "datePosted": "5 days ago",
      "post": "Principal Software Consultant (Dynamics 365)",
      "tag1": "Full-time",
      "tag2": "Senior level",
      "pay": "$65/hr",
      "location": "Lahore, Pakistan"
    },
    {
      "brandLogo": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      "companyName": "Google ",
      "datePosted": "1 week ago",
      "post": "Google Ads Specialist",
      "tag1": "Full-time",
      "tag2": "Mid level",
      "pay": "$35/hr",
      "location": "Karachi, Pakistan"
    },
    {
      "brandLogo": "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
      "companyName": "Amazon (AWS)",
      "datePosted": "2 days ago",
      "post": "Cloud Solutions Architect",
      "tag1": "Full-time",
      "tag2": "Senior level",
      "pay": "$75/hr",
      "location": "Islamabad, Pakistan"
    },
    {
      "brandLogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY6dj_Qce1ygmzf2e1R7mzN5Is2ASR9DYbdg&s",
      "companyName": "Careem ",
      "datePosted": "3 days ago",
      "post": "Senior Software Engineer - Backend",
      "tag1": "Full-time",
      "tag2": "Senior level",
      "pay": "$50/hr",
      "location": "Karachi, Pakistan"
    },
    {
      "brandLogo": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg",
      "companyName": "Meta",
      "datePosted": "10 days ago",
      "post": "Paid Media Specialist (Meta Ads)",
      "tag1": "Full-time",
      "tag2": "Junior level",
      "pay": "$28/hr",
      "location": "Remote, Pakistan"
    },
    {
      "brandLogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxuLzsKFjLE3LplEUokeyKGV5pdykmTTt5hg&s",
      "companyName": "10Pearls",
      "datePosted": "1 day ago",
      "post": "Staff Software Consultant",
      "tag1": "Full-time",
      "tag2": "Senior level",
      "pay": "$60/hr",
      "location": "Karachi, Pakistan"
    },
    {
      "brandLogo": "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
      "companyName": "IBM",
      "datePosted": "4 days ago",
      "post": "Data Engineer (Watson AI)",
      "tag1": "Full-time",
      "tag2": "Mid level",
      "pay": "$45/hr",
      "location": "Islamabad, Pakistan"
    },
    {
      "brandLogo": "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
      "companyName": "Netflix",
      "datePosted": "6 days ago",
      "post": "Senior React Native Engineer",
      "tag1": "Full-time",
      "tag2": "Senior level",
      "pay": "$80/hr",
      "location": "Remote, Pakistan"
    },
    {
      "brandLogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXQzKnDNt3oG0lls29Xp0e4iapGfklQllbHA&s",
      "companyName": "Jazz (PMCL)",
      "datePosted": "5 days ago",
      "post": "Expert Cloud Infrastructure Engineer",
      "tag1": "Full-time",
      "tag2": "Senior level",
      "pay": "$48/hr",
      "location": "Islamabad, Pakistan"
    },
    {
      "brandLogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbcImzbvfNrwb9iO3bTJ624zNabcepIsIzxw&s",
      "companyName": "Oracle",
      "datePosted": "12 hours ago",
      "post": "Applications Developer",
      "tag1": "Full-time",
      "tag2": "Junior level",
      "pay": "$30/hr",
      "location": "Lahore, Pakistan"
    }
  ];
  return (
    <div className='parent'>
      {jobOpening.map(function (ele, idx) {

        return <div key={idx}> <Card url={ele.brandLogo} name={ele.companyName} date={ele.datePosted} post={ele.post} tag1={ele.tag1} tag2={ele.tag2} pay={ele.pay} location={ele.location} />
        </div>
      })}
    </div >
  )
}

export default App
