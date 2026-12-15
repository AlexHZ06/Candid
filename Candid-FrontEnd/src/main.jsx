import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Index from './pages/index'
import SignIn from './pages/signin'
import PhotographerHome from './pages/photographerHome'
import { BrowserRouter, createBrowserRouter, RouterProvider } from 'react-router-dom'
import Gallery from './pages/gallery'
import Album from './pages/album'
import AlbumEdit from './pages/albumEdit'
import ImageSearch from './pages/imageSearch'
import SignUp from './pages/signup'
import AddImage from './pages/addimage'
import AlbumCreate from './pages/albumCreate'
import RejectedJwt from './pages/rejectedJwt'
import ClientHome from './pages/ClientHome'
import Profiles from './pages/profiles'
import CreateProfile from './pages/createProflie'
import MakeBooking from './pages/makeBooking'
import EditSchedule from './pages/editSchedule'
import ClientPage from './pages/clientPage'
import Booking from './pages/booking'
import FormEdit from './pages/formEdit'
import MakeQuestion from './pages/makeQuestion'
import FormFill from './pages/fillForm'
import BookingDetails from './pages/bookingDetails'
import CchatPage from './pages/cchatPage'
import PchatPage from './pages/pchatPage'
import ImageCard from './pages/imageCard'
import PhotographerUser from './pages/photographerUser'
import AlbumView from './pages/albumView'
import ClientUser from './pages/clientUser'
import Bookings from './pages/bookings'
import ClientBookingDetails from './pages/clientBookingDetails'

const router = createBrowserRouter([

  {path:"/", element: <Index/>},
  {path:"/signin", element: <SignIn/>},
  {path:"/phome", element:<PhotographerHome/>},
  {path:"/gallery", element:<Gallery/>},
  {path:"/album/:albumId/:albumName", element:<Album/>},
  {path:"/albumedit/:albumId/:albumName", element:<AlbumEdit/>},
  {path:"/imageSearch", element:<ImageSearch/>},
  {path:"/signup", element:<SignUp/>},
  {path:"/addimage/:albumId/:albumName", element:<AddImage/>},
  {path:"/rejectedjwt", element:<RejectedJwt/>},
  {path:"/albumcreate", element:<AlbumCreate/>},
  {path:"/chome", element:<ClientHome/>},
  {path:"/profiles", element:<Profiles/>},
  {path:"/createprofile", element:<CreateProfile/>},
  {path:"/makebooking/:userid", element:<MakeBooking/>},
  {path:"/editschedule", element:<EditSchedule/>},
  {path:"/clientpage", element:<ClientPage/>},
  {path:"/booking/:bookingid", element:<Booking/>},
  {path:"/formEdit", element:<FormEdit/>},
  {path:"/makeQuestion", element:<MakeQuestion/>},
  {path:"/fillform/:photographerid", element:<FormFill/>},
  {path:"/bookingdetails", element:<BookingDetails/>},
  {path:"/cchatpage", element:<CchatPage/>},
  {path:"/pchatpage", element:<PchatPage/>},
  {path:"/imagecard", element:<ImageCard/>},
  {path:"/photographeruser/:userid", element:<PhotographerUser/>},
  {path:"/albumview/:albumId/:albumName/:userid", element:<AlbumView/>},
  {path:"/userpage/:userid", element:<ClientUser/>},
  {path:"/clientbookings", element:<Bookings/>},
  {path:"/clientbooking/:bookingid", element:<ClientBookingDetails/>}
  

])

console.log("main.jsx loaded");

const rootElement = document.getElementById('root');
console.log("Root element:", rootElement);

createRoot(rootElement).render(
  <RouterProvider router={router} />
);