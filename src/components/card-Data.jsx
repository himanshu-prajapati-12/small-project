import React from 'react'
import Card from './cards'


const CardData = () => {
const jobs = [
  {
    id: 1,
    image: "https://imgs.search.brave.com/j6r6ao6cXwWVP9cEJJn-4Re6oAK3rjoouzpXaAo8btI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzEyLzg3Lzk5LzAy/LzM2MF9GXzEyODc5/OTAyMzBfa2dZYWhP/d1pueU5KWWVSTTBC/SUt6N3prTmRwQW56/QUguanBn",
    company: "Google",
    role: "Frontend Developer",
    salary: "12 LPA",
    location: "Bangalore",
    type: "Full Time"
  },
  {
    id: 2,
    image:"https://imgs.search.brave.com/us-SCyLBHmAwii8IPFjnFdfN-OqYVuS7QQVupo3rk4s/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2Y0LzI5/LzZhL2Y0Mjk2YWUy/ZjRjNzE2NjVkZGM4/OTgwZTAyN2Y5OGFl/LmpwZw",
    company: "Amazon",
    role: "Backend Developer",
    salary: "15 LPA",
    location: "Hyderabad",
    type: "Internship"
  },
  {
    id: 3,
     image:"https://imgs.search.brave.com/KKhfczui9OnmviEj4md_n9fUO5mIAo6pno-6T25bsW0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi90Y2Et/bGV0dGVyLWxvZ28t/ZGVzaWduLWJsYWNr/LWJhY2tncm91bmQt/dGNhLWNyZWF0aXZl/LWluaXRpYWxzLWxl/dHRlci1sb2dvLWNv/bmNlcHQtdGNhLWxl/dHRlci1kZXNpZ24t/dGNhLXdoaXRlLWxl/dHRlci1kZXNpZ24t/MjIxMTc5ODQ4Lmpw/Zw",
    company: "TCS",
    role: "React Developer",
    salary: "6 LPA",
    location: "Pune",
    type: "Full Time"
  },
  {
    id: 4,
     image:"https://imgs.search.brave.com/vOo1gdlSfDhRfM-dOjKzkVNqI_D6Sxtn_LN-J-_Bkf4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly92ZWN0/b3JzZWVrLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyMy8w/NC9JbmZvc3lzLUxv/Z28tVmVjdG9yLmpw/Zw",
    company: "Infosys",
    role: "Java Developer",
    salary: "7 LPA",
    location: "Chennai",
    type: "Full Time"
  },
  {
    id: 5,
     image:"https://imgs.search.brave.com/gGIAcjm8TqTjz6WoXbsicKNjlEjQU4lQSYiH4qSsOw4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzRhLzNl/Lzc3LzRhM2U3Nzgz/YTdhODUxYzFmNzQ1/YThmYjZmY2ZmZGQ1/LmpwZw",
    company: "Wipro",
    role: "QA Tester",
    salary: "5 LPA",
    location: "Noida",
    type: "Part Time"
  },
  {
    id: 6,
     image:"https://imgs.search.brave.com/mI6gV1DDfxvA-4qWFAf3szJEhKupsnMuK2qP51k1i0g/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjEv/NDk2LzMyMi9zbWFs/bC9taWNyb3NvZnQt/c29mdHdhcmUtYnJh/bmQtbG9nby1zeW1i/b2wtd2l0aC1uYW1l/LWRlc2lnbi1pbGx1/c3RyYXRpb24td2l0/aC1ibGFjay1iYWNr/Z3JvdW5kLWZyZWUt/dmVjdG9yLmpwZw",
    company: "Microsoft",
    role: "Cloud Engineer",
    salary: "18 LPA",
    location: "Bangalore",
    type: "Full Time"
  },
  {
    id: 7,
     image:"https://imgs.search.brave.com/5vgf0Cw1AoGC11XQGvzpDG41Kt-gI9HgVUthnDhJSQM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jYXZp/bmthcmUuY29tL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDIxLzEy/L0ZsaXBrYXJ0LUxv/Z28tcmVtb3ZlYmct/cHJldmlldy0zMDB4/MzAwLnBuZw",
    company: "Flipkart",
    role: "Node Developer",
    salary: "10 LPA",
    location: "Delhi",
    type: "Internship"
  },
  {
    id: 8,
     image:"https://imgs.search.brave.com/U5nSyzmjdd6tEdL64AYVM5p4nodFgUiqWcsO5N8gLJ0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jcnlz/dGFscG5nLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyNC8w/OS9BY2NlbnR1cmUt/TG9nby5wbmc",
    company: "Accenture",
    role: "UI Developer",
    salary: "8 LPA",
    location: "Mumbai",
    type: "Full Time"
  },
  {
    id: 9,
     image:"https://imgs.search.brave.com/OQ7O0OsFlHCJFmZ_Hd02CAlW2YdNXLQtjW0Cq5THTyI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly92ZWN0/b3JzZWVrLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyMy8w/OC9IQ0wtV2hpdGUt/TG9nby1WZWN0b3Iu/c3ZnLS0zMDB4MzAw/LnBuZw",
    company: "HCL",
    role: "Support Engineer",
    salary: "4 LPA",
    location: "Lucknow",
    type: "Part Time"
  },
  {
    id: 10,
     image:"https://imgs.search.brave.com/Q0hfc946iRxX1rVFX7i31qMaPZ8yUgRxK69PGOjBi48/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNjYv/MTE4LzU0NS9zbWFs/bC9hZG9iZS1sb2dv/LXN0YW5kYXJkLWlj/b24tYXBwLWxvZ28t/ZWRpdGFibGUtdHJh/bnNwYXJlbnQtYmFj/a2dyb3VuZC1wcmVt/aXVtLXNvY2lhbC1t/ZWRpYS1kZXNpZ24t/Zm9yLWRpZ2l0YWwt/ZG93bmxvYWQtZnJl/ZS1wbmcucG5n",
    company: "Adobe",
    role: "Full Stack Developer",
    salary: "20 LPA",
    location: "Gurgaon",
    type: "Full Time"
  }
]

  return (
    <div>
       {jobs.map((data, index) => {
  return (
    <Card
      key={index}
      image={data.image}
      company={data.company}
      role={data.role}
      salary={data.salary}
      location={data.location}
      type={data.type}
    />
  )
})}


    </div>
  )
}

export default CardData