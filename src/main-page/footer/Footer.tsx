import { FC, useState } from "react";
import "../../SCSS/footer.scss"
import logoSVG from "../../img/logo/logo.svg"
import instIcon from "../../img/social/inst.svg"
import { HeaderMenuHOC } from "../header/HeaderMenuHOC";
import { Link } from "react-router-dom";
export const Footer: FC = () => {
    const [activeSection, setActiveSection] = useState<string | null>(null);
    const handleClickMenu = (id: string) => {
        setActiveSection(prev => (prev === id ? null : id));
    };
    // const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    //     if (!event.currentTarget.contains(event.relatedTarget)) {
    //         setActiveSection(null);
    //     }
    // };
    return <footer className="footer">
        <div className="footer__container">
            <div className="footer__main">
                <div className="footer__logo logo">
                    <img className="footer__logo-img logo__img" src={logoSVG} alt="" />
                    <a href="tel:3296152591" className="footer__tel-hiden">32-961-525-911</a>
                </div>
                <a href="tel:3296152591" className="footer__tel">32-961-525-911</a>
                <div className="footer__info">
                    <div className="footer__info-item">
                        <div className="footer__info-title">Время работы:</div>
                        <div className="footer__info-content">с 10:00 до 19:00</div>
                    </div>
                    <div className="footer__info-item">
                        <div className="footer__info-title">Адрес:</div>
                        <a href="https://www.googlemaps.com/" className="footer__info-content">Чернодар,
                            ул. Киевская 144 корп. - 1</a>
                    </div>
                    <div className="footer__info-item">
                        <div className="footer__info-title">Почта:</div>
                        <a href="mailto:autoemail@gmail.com" className="footer__info-content">autoemail@gmail.com</a>
                    </div>
                </div>
                <div className="footer__social">
                    <div className="footer__social-title">Мы в Инстаграме</div>
                    <a className="footer__social-img" href="https://www.instagram.com">
                        <img src={instIcon} alt="" />
                    </a>
                </div>
            </div>
            <div className="footer__navigation">
                <div className="footer__item">
                    <div className="footer__item-title"><Link to="/kitchen">Кухни</Link></div>
                    <ul className="footer__item-content">
                        <li className="footer__item-list">
                            <Link to="/kitchen">Модульные кухни</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Готовые комплекты</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Маленькие кухни</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Угловые кухни</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Кухонные уголки</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Столы кухонные</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Стулья для кухни</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Комплектующие</Link>
                        </li>
                    </ul>
                </div>
                <div className="footer__item">
                    <div className="footer__item-title"><Link to="/kitchen">Гостинные</Link></div>
                    <ul className="footer__item-content">
                        <li className="footer__item-list">
                            <Link to="/kitchen">Модульные
                            </Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Журнальные столы</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Полки</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Тумбы под ТВ</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Шкафы</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Стеллажи</Link>
                        </li>
                    </ul>
                </div>
                <div className="footer__item">
                    <div className="footer__item-title"><Link to="/kitchen">Спальни</Link></div>
                    <ul className="footer__item-content">
                        <li className="footer__item-list">
                            <Link to="/kitchen">Кровати</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Матрацы</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Шкафы</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Комоды</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Столы туалетные</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Тумбы прикроватные</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Зеркала</Link>
                        </li>
                    </ul>
                </div>
                <div className="footer__item">
                    <div className="footer__item-title"><Link to="/kitchen">Диваны</Link></div>
                    <ul className="footer__item-content">
                        <li className="footer__item-list">
                            <Link to="/kitchen">Прямые</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Угловые</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">На металлокаркасе</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Кресла</Link>
                        </li>
                    </ul>
                </div>
                <div className="footer__item">
                    <div className="footer__item-title"><Link to="/kitchen">Детские</Link></div>
                    <ul className="footer__item-content">
                        <li className="footer__item-list">
                            <Link to="/kitchen">Кровати</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Полки</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Столы</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Тумбы</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Шкафы</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Комоды</Link>
                        </li>
                    </ul>
                </div>
                <div className="footer__item">
                    <div className="footer__item-title"><Link to="/kitchen">Прихожие</Link></div>
                    <ul className="footer__item-content">
                        <li className="footer__item-list">
                            <Link to="/kitchen">Модульные</Link>
                        </li>
                        <li className="footer__item-list">
                            <Link to="/kitchen">Обувницы</Link>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="footer__navigation-hiden">
                <HeaderMenuHOC variant="header" icon={false} activeSection={activeSection} handleClickMenu={handleClickMenu} />
            </div>
        </div>
        <div className="footer__copyrite">© Все права защищены</div>
    </footer>
}