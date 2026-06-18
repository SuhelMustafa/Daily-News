import SocialLogin from "../SocialLogin/SocialLogin"
import FindUs from "./FindUs"
import Qzone from "./Qzone"

function RightAside() {
  return (
    <div className="space-y-8">
      <SocialLogin></SocialLogin>
      <FindUs></FindUs>
      <Qzone></Qzone>
    </div>
  )
}

export default RightAside