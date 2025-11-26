import { useState } from 'react'
import Card from "./components/card/Card";

function App() {
	const jobs = [
		{
			id: 1,
			company: "Amazon",
			postedTime: "5 days ago",
			title: "Senior UI/UX Designer",
			jobType: "Part Time",
			level: "Senior Level",
			rate: "$50/hr",
			location: "Dhaka, BD",
			logo: "https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg"
		},
		{
			id: 2,
			company: "Google",
			postedTime: "2 days ago",
			title: "Frontend Developer",
			jobType: "Full Time",
			level: "Mid Level",
			rate: "$60/hr",
			location: "Remote",
    		logo: "https://thumbs.dreamstime.com/b/google-logo-vector-format-white-background-illustration-407571048.jpg"
		},
		{
			id: 3,
			company: "Meta",
			postedTime: "1 day ago",
			title: "Product Designer",
			jobType: "Contract",
			level: "Senior Level",
			rate: "$55/hr",
			location: "Dhaka, BD",
    		logo: "https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png"
		},
		{
			id: 4,
			company: "Netflix",
			postedTime: "7 days ago",
			title: "Full Stack Engineer",
			jobType: "Full Time",
			level: "Senior Level",
			rate: "$70/hr",
			location: "Remote",
    		logo: "https://static.vecteezy.com/system/resources/previews/042/165/811/non_2x/netflix-logo-transparent-background-free-png.png"
		},
		{
			id: 5,
			company: "Spotify",
			postedTime: "10 days ago",
			title: "UI Designer",
			jobType: "Part Time",
			level: "Junior Level",
			rate: "$35/hr",
			location: "Chattogram, BD",
 		   	logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/2048px-Spotify_logo_without_text.svg.png"
		},
		{
			id: 6,
			company: "Adobe",
			postedTime: "3 days ago",
			title: "Graphic Designer",
			jobType: "Full Time",
			level: "Mid Level",
			rate: "$40/hr",
			location: "Dhaka, BD",
   			logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrwQfjxYHgFGWPe6kpIwq3xWtlcSrBgjqfbA&s"
		},
		{
			id: 7,
			company: "Tesla",
			postedTime: "12 days ago",
			title: "Frontend Engineer",
			jobType: "Full Time",
			level: "Senior Level",
			rate: "$65/hr",
			location: "Remote",
    		logo: "https://static.vecteezy.com/system/resources/previews/020/975/565/non_2x/tesla-logo-tesla-icon-transparent-free-png.png"
		},
		{
			id: 8,
			company: "Dropbox",
			postedTime: "8 days ago",
			title: "Backend Developer",
			jobType: "Contract",
			level: "Mid Level",
			rate: "$55/hr",
			location: "Sylhet, BD",
    		logo: "https://cdn3.iconfinder.com/data/icons/social-media-2068/64/_dropbox-512.png"
		},
		{
			id: 9,
			company: "Figma",
			postedTime: "4 days ago",
			title: "Product Researcher",
			jobType: "Part Time",
			level: "Junior Level",
			rate: "$30/hr",
			location: "Remote",
    		logo: "https://w7.pngwing.com/pngs/911/515/png-transparent-figma-logo-brand-logos-brands-in-colors-icon-thumbnail.png"
		},
		{
			id: 10,
			company: "Uber",
			postedTime: "6 days ago",
			title: "Mobile App Developer",
			jobType: "Full Time",
			level: "Mid Level",
			rate: "$50/hr",
			location: "Dhaka, BD",
			logo: "https://cdn-icons-png.flaticon.com/512/732/732135.png"
		},
		{
			id: 11,
			company: "Airbnb",
			postedTime: "9 days ago",
			title: "UI/UX Intern",
			jobType: "Internship",
			level: "Entry Level",
			rate: "$15/hr",
			location: "Dhaka, BD",
			logo: "https://images.seeklogo.com/logo-png/27/2/airbnb-logo-png_seeklogo-272806.png"
		},
		{
			id: 12,
			company: "Shopify",
			postedTime: "11 days ago",
			title: "React Developer",
			jobType: "Full Time",
			level: "Mid Level",
			rate: "$45/hr",
			location: "Remote",
			logo: "https://icon2.cleanpng.com/20190306/gfa/kisspng-shopify-e-commerce-website-magento-logo-1713902560409.webp"
		}
	];


	return (
		<>
			<div className='card-wrapper'>
				{jobs.map((arr) => {
					return ( 
						<div key = {arr.id}>
							<Card 
								logo = {arr.logo} 
								company = {arr.company} 
								postTime = {arr.postedTime} 
								title = {arr.title} 
								jobType = {arr.jobType} 
								level = {arr.level} 
								rate = {arr.rate} 
								location = {arr.location} 
							/>
						</div>
					)
				})}
			</div>
		</>
	)
}

export default App
