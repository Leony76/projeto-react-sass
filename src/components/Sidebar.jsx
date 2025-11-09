import Avatar from "../img/lrc_fire.png"
import SocialNetworks from "./SocialNetworks";
import InformationContainer from "./InformationContainer";

import "../styles/components/sidebar.sass";

const Sidebar = () => {
  return (
    <aside id="sidebar">
      <img src={Avatar} alt="Leony L. Barros"/>
      <p className="title">Desenvolvedor</p>
      <SocialNetworks/>
      <InformationContainer/>
      <a href="#" className="btn">Download currículo</a>
    </aside>
  )
}

export default Sidebar