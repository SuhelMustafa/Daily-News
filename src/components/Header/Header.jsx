import { format } from 'date-fns'
import logo from '../../assets/logo.png'
function Header() {
  return (
    <div className='flex justify-center flex-col items-center gap-3 mt-5'>
      <img className='w-117 h-15' src={logo} alt="" />
      <p className='text-accent'>Journalism Without Fear or Favor</p>
      <p className='font-semibold text-accent'>{format(new Date(), "EEEE, MMMM MM, yyyy")}</p>
    </div>
  )
}

export default Header