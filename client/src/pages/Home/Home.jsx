import { Helmet } from 'react-helmet-async'
import { MdAddHomeWork } from "react-icons/md";
import { FaIdCard } from "react-icons/fa";
import { FaMoneyCheckDollar } from "react-icons/fa6";
import { IoMdSchool } from "react-icons/io";
const Home = () => {
  return (
    <div>
      <Helmet>
        <title> Kuyau contact</title>
      </Helmet>
      <img src="https://ibb.co.com/RGzz0H8h" alt="" />
      <div>
        <div
  className="hero min-h-screen"
  style={{
    backgroundImage:
      "url(https://i.ibb.co.com/cKDDFTqb/Home-Slider.jpg)",
  }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div className="max-w-md">
      <h1 className="mb-5 text-5xl font-bold">Hello To kyau</h1>
     
      
    </div>
  </div>
</div>
      </div>
      <div className='grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-3'>
        <div className="card bg-base-100 w-full shadow-lg">
          <div className="card-body">
            <div className='text-center flex justify-center'>
              <MdAddHomeWork className='text-5xl ' />
            </div>
            <h2 className="text-2xl font-semibold text-center" >Admission</h2>
            
            <p className='text-center w-full'>Khawaja Yunu Ali University (KYAU) has both online and offline admission process. Our admission officer conducts the admission process in an organized and disciplined way. Please, Contact admission desk for admission information.</p>
            
          </div>
        </div>
        <div className="card bg-base-100 w-full shadow-lg">
          <div className="card-body">
            <div className='text-center flex justify-center'>
              <FaIdCard className='text-5xl ' />
            </div>
            <h2 className="text-2xl font-semibold text-center" >Program</h2>
            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
            <div className="card-actions justify-end">
              
            </div>
          </div>
        </div>
        <div className="card bg-base-100 w-full shadow-lg">
          <div className="card-body">
            <div className='text-center flex justify-center'>
              <FaMoneyCheckDollar className='text-5xl ' />
            </div>
            <h2 className="text-2xl font-semibold text-center" >Tution Fees</h2>
            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
            <div className="card-actions justify-end">
              
            </div>
          </div>
        </div>
        <div className="card bg-base-100 w-full shadow-lg">
          <div className="card-body">
            <div className='text-center flex justify-center'>
              <IoMdSchool className='text-5xl ' />
            </div>
            <h2 className="text-2xl font-semibold text-center" >Scholarship</h2>
            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
            <div className="card-actions justify-end">
              
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
