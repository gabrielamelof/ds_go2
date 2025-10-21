import missao from '../assets/dsgo_icones/missoes.png';
import mapa from '../assets/dsgo_icones/geolocalizacao.png';
import bau from '../assets/dsgo_icones/inventario.png';
import camera from '../assets/dsgo_icones/camera.png';
import { Link } from 'react-router-dom'
export function Menu() {
    return (
        <section className='menu'>
            <ul>
                
                <li>
                    <Link to = 'missao'>
                        <figure>
                            <img src={missao} alt="Ícone de missões" />
                            <figcaption>Missões</figcaption>
                        </figure>
                    </Link>
                </li>
                
                
                <li>
                    <figure>
                        <img src={bau} alt="Ícone de inventário" />
                        <figcaption>Inventário</figcaption>
                    </figure>
                    
                </li>
                <li>
                    <figure>
                        <img src={mapa} alt="Ícone de geoLocalização" />
                        <figcaption>GeoLocalização</figcaption>
                    </figure>
                </li>
                 <li>
                    
                    <figure>
                        <img src={camera} alt="Ícone de câmera" />
                        <figcaption>Camera</figcaption>
                    </figure>
                    
                </li>
            </ul>
        </section>
    )
}