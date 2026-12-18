import Icon from './Icon.jsx'
import { LOGO, NEGOCIO } from '../data.js'

export default function Footer({ setVista }) {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <img src={LOGO} alt="" width="56" height="56" />
        <div>
          <p className="footer-name">Pétalos Floristería</p>
          <p className="footer-motto">“Pétalos hace que tu día especial se vuelva inolvidable”</p>
        </div>
      </div>

      <div className="footer-cols">
        <div>
          <h3>Visítanos</h3>
          <p><Icon name="pin" size={16} /> {NEGOCIO.direccion}</p>
          <p><Icon name="clock" size={16} /> {NEGOCIO.horario}</p>
        </div>
        <div>
          <h3>Escríbenos</h3>
          <p>
            <a href={`https://wa.me/${NEGOCIO.whatsapp}`} target="_blank" rel="noreferrer">
              <Icon name="whatsapp" size={16} /> {NEGOCIO.telefono}
            </a>
          </p>
          <p>
            <a href={`https://instagram.com/${NEGOCIO.instagram}`} target="_blank" rel="noreferrer">
              Instagram @{NEGOCIO.instagram}
            </a>
          </p>
          <p>Facebook y TikTok: Pétalos Floristería</p>
        </div>
        <div>
          <h3>Tienda</h3>
          <p><button className="link-btn light" onClick={() => setVista('tienda')}>Catálogo</button></p>
          <p><button className="link-btn light" onClick={() => setVista('club')}>Club Pétalos</button></p>
          <p><button className="link-btn light" onClick={() => setVista('negocio')}>Vista del negocio</button></p>
        </div>
      </div>

      <p className="credit">
        Prototipo elaborado por Paul, estudiante de Ingeniería en Software de la UTN. Fotos tomadas
        del catálogo de WhatsApp de la tienda.
      </p>
    </footer>
  )
}
