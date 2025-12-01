import missao from '../assets/dsgo_icones/missoes.png';
import mapa from '../assets/dsgo_icones/geolocalizacao.png';
import bau from '../assets/dsgo_icones/inventario.png';
import camera from '../assets/dsgo_icones/camera.png';
import { Link } from 'react-router-dom';

export function Menu() {
  return (
    // menu de navegação do DescendentesGo
    <nav className='menu' aria-label="Menu principal">
      <ul>
        <li>
          <Link to='missao'>
            <figure>
              <img src={missao} alt="Ícone de missões" />
              <figcaption>Missões</figcaption>
            </figure>
          </Link>
        </li>

        
          <li>
            <Link to="inventario">
              <figure>
                <img src={bau} alt="Ícone de inventário" />
                <figcaption>Inventário</figcaption>
              </figure>
            </Link>
          </li>
        
        

        <li>
          
          <Link to="geolocalizacao">
            <figure>
                <img src={mapa} alt="Ícone de geolocalização" />
                <figcaption>GeoLocalização</figcaption>
              </figure>
          </Link>
            
            
        </li>

        <li>
          <Link to="galeria">
            <figure>
              <img src={camera} alt="Ícone de câmera" />
              <figcaption>Câmera</figcaption>
            </figure>
          </Link>
          
        </li>
      </ul>
    </nav>
  );
}
0