import man_1 from "../img/man_1.png";
import man_2 from "../img//man_2.png";
import man_3 from "../img/man_3.png";
import man_4 from "../img/man_4.png";
import woman_1 from "../img/woman-1.png";
import woman_2 from "../img/woman-2.png";
import woman_3 from "../img/woman-3.png";
import logo from "../img/logo.png";
import main_banner from "../img/main-banner.jpg";
import tick_1 from "../img/tick_1.png";
import cross_1 from "../img/cross_1.png";

export const assests = {
    man_1,
    man_2,
    man_3,
    man_4,
    woman_1,
    woman_2,
    woman_3,
    logo,
    main_banner,
    tick_1,
    cross_1
}

export const subjectData = [
    {
        subject: 'Physics'
    },
    {
        subject: 'Chemistry'
    },
    {
        subject: 'Maths'
    },
    {
        subject: 'Business_Studies'
    },
    {
        subject: 'Accounts'
    },
    {
        subject: 'Economics'
    },
    {
        subject: 'History'
    },
    {
        subject: 'Geography'
    },
    {
        subject: 'Literature'
    },
]

export const slots = ['10:00 AM-11:00 AM','11:00 AM-12:00 PM',
    '12:00 PM-01:00 PM','01:00 AM-02:00 PM',
    '02:00 PM-03:00 PM','03:00 AM-04:00 PM'];

const date = new Date();
const day = date.getDate();
const month = date.getMonth();
const year = date.getFullYear();
const mod = findDaysInMonth(year, month);
function findDaysInMonth(year,month){
    return new Date(year, month, 0).getDate();
}

const dates = [];
for(let i=1;i<=7;i++){
    let value = (day+i)%mod;
    if(value!==0){
        dates.push(value)
    }
    else{
        dates.push(mod);
    }
}

export default dates;

export const teachers = [
    {
        id: 101,
        name: 'Richard James',
        image: man_1,
        gender: 'Male',
        speciality: 'Physics',
        experience: '5 Years',
        featured: true
    },
    {
        id: 102,
        name: 'James Haroop',
        image: man_2,
        gender: 'Male',
        speciality: 'Physics',
        experience: '6 Years',
        featured: false
    },
    {
        id: 103,
        name: 'David Rogers',
        image: man_3,
        gender: 'Male',
        speciality: 'Physics',
        experience: '7 Years',
        featured: false
    },
    {
        id: 104,
        name: 'Katrina Wills',
        image: woman_2,
        gender: 'Female',
        speciality: 'Physics',
        experience: '8 Years',
        featured: true
    },
    {
        id: 201,
        name: 'John Phillips',
        image: man_1,
        gender: 'Male',
        speciality: 'Chemistry',
        experience: '5 Years',
        featured: false
    },
    {
        id: 202,
        name: 'Kate Bishop',
        image: woman_1,
        gender: 'Female',
        speciality: 'Chemistry',
        experience: '6 Years',
        featured: true
    },
    {
        id: 203,
        name: 'Abishek Verma',
        image: man_2,
        gender: 'Male',
        speciality: 'Chemistry',
        experience: '7 Years',
        featured: false
    },
    {
        id: 204,
        name: 'Suraj Sharma',
        image: man_3,
        gender: 'Male',
        speciality: 'Chemistry',
        experience: '8 Years',
        featured: true
    },
    {
        id: 301,
        name: 'Pratap Singh',
        image: man_1,
        gender: 'Male',
        speciality: 'Maths',
        experience: '5 Years',
        featured: false
    },
    {
        id: 302,
        name: 'Kate Banner',
        image: woman_3,
        gender: 'Female',
        speciality: 'Maths',
        experience: '6 Years',
        featured: true
    },
    {
        id: 303,
        name: 'Bruce David',
        image: man_2,
        gender: 'Male',
        speciality: 'Maths',
        experience: '7 Years',
        featured: true
    },
    {
        id: 304,
        name: 'Rahul Sharma',
        image: man_3,
        gender: 'Male',
        speciality: 'Maths',
        experience: '8 Years',
        featured: false
    },
    {
        id: 401,
        name: 'David James',
        image: man_1,
        gender: 'Male',
        speciality: 'Business_Studies',
        experience: '5 Years',
        featured: true
    },
    {
        id: 402,
        name: 'James Jhon',
        image: man_2,
        gender: 'Male',
        speciality: 'Business_Studies',
        experience: '6 Years',
        featured: false
    },
    {
        id: 403,
        name: 'David Steve',
        image: man_3,
        gender: 'Male',
        speciality: 'Business_Studies',
        experience: '7 Years',
        featured: false
    },
    {
        id: 404,
        name: 'Katrina Watts',
        image: woman_2,
        gender: 'Female',
        speciality: 'Business_Studies',
        experience: '8 Years',
        featured: false
    },
    {
        id: 501,
        name: 'John Matt',
        image: man_1,
        gender: 'Male',
        speciality: 'Accounts',
        experience: '5 Years',
        featured: false
    },
    {
        id: 502,
        name: 'Ronan Bishop',
        image: woman_1,
        gender: 'Female',
        speciality: 'Accounts',
        experience: '6 Years',
        featured: true
    },
    {
        id: 503,
        name: 'Mohit Verma',
        image: man_2,
        gender: 'Male',
        speciality: 'Accounts',
        experience: '7 Years',
        featured: false
    },
    {
        id: 504,
        name: 'Idris Alba',
        image: man_3,
        gender: 'Male',
        speciality: 'Accounts',
        experience: '8 Years',
        featured: false
    },
    {
        id: 601,
        name: 'Pratap Chaudhary',
        image: man_1,
        gender: 'Male',
        speciality: 'Economics',
        experience: '5 Years',
        featured: false
    },
    {
        id: 602,
        name: 'Hailey Stark',
        image: woman_3,
        gender: 'Female',
        speciality: 'Economics',
        experience: '6 Years',
        featured: false
    },
    {
        id: 603,
        name: 'David Watson',
        image: man_2,
        gender: 'Male',
        speciality: 'Economics',
        experience: '7 Years',
        featured: true
    },
    {
        id: 604,
        name: 'Kapil Sharma',
        image: man_3,
        gender: 'Male',
        speciality: 'Economics',
        experience: '8 Years',
        featured: false
    },
    {
        id: 701,
        name: 'Michael Mary',
        image: man_1,
        gender: 'Male',
        speciality: 'History',
        experience: '5 Years',
        featured: true
    },
    {
        id: 702,
        name: 'James Gunn',
        image: man_2,
        gender: 'Male',
        speciality: 'History',
        experience: '6 Years',
        featured: false
    },
    {
        id: 703,
        name: 'Robert Woods',
        image: man_3,
        gender: 'Male',
        speciality: 'History',
        experience: '7 Years',
        featured: false
    },
    {
        id: 704,
        name: 'Patricia Cruise',
        image: woman_2,
        gender: 'Female',
        speciality: 'History',
        experience: '8 Years',
        featured: false
    },
    {
        id: 801,
        name: 'John Michael',
        image: man_1,
        gender: 'Male',
        speciality: 'Geography',
        experience: '5 Years',
        featured: false
    },
    {
        id: 802,
        name: 'Mary Rolls',
        image: woman_1,
        gender: 'Female',
        speciality: 'Geography',
        experience: '6 Years',
        featured: true
    },
    {
        id: 803,
        name: 'Pankaj Oberoi',
        image: man_2,
        gender: 'Male',
        speciality: 'Geography',
        experience: '7 Years',
        featured: false
    },
    {
        id: 804,
        name: 'John Hopper',
        image: man_3,
        gender: 'Male',
        speciality: 'Geography',
        experience: '8 Years',
        featured: false
    },
    {
        id: 901,
        name: 'Pratap Jain',
        image: man_1,
        gender: 'Male',
        speciality: 'Literature',
        experience: '5 Years',
        featured: false
    },
    {
        id: 902,
        name: 'Emma Noaha',
        image: woman_3,
        gender: 'Female',
        speciality: 'Literature',
        experience: '6 Years',
        featured: false
    },
    {
        id: 903,
        name: 'Liam Parker',
        image: man_2,
        gender: 'Male',
        speciality: 'Literature',
        experience: '7 Years',
        featured: true
    },
    {
        id: 904,
        name: 'Olivia Stone',
        image: woman_2,
        gender: 'Female',
        speciality: 'Literature',
        experience: '8 Years',
        featured: false
    },
]

export const LOGO = "https://www.pinterest.com/pin/27232772739787594";