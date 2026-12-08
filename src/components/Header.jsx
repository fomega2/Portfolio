import { usePreferences, PreferenceControls } from '../context/Preferences';
import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import device from './Devices';
import '../index.css';
import FabianCV from "/files/FabianCV.pdf";
import { Link } from "react-router-dom";

library.add({faBars});

const UlHeader = styled.div`
    display: block;
    margin-right:2em;
    @media ${device.mobileS} {
        display: flex;
        flex-direction:column;
        width:100%;
        background-color: var(--background);
        float:right;
        display: flex;
        margin-right:0em;
    }
    @media ${device.mobileM} {
        display: flex;
        flex-direction:column;
        width:100%;
        background-color: var(--background);
        float:right;
        display: flex;
        margin-right:0em;
    }
    @media ${device.mobileL} {
        display: flex;
        flex-direction:column;
        width:100%;
        background-color: var(--background);
        float:right;
        margin-right:0em;
    }
    @media ${device.tablet} {
        display: flex;
        flex-direction: row;
        width:auto;
        margin-right:2em;
    }
`

const LiHeader = styled.div`
    z-index: 3; /* Specify a stack order in case you're using a different order for other elements */
    margin-right: 0rem;
    margin-top:0rem;
    background-color:var(--background);
    font-size:2rem;
    @media ${device.tablet} {
        margin-right: 1rem;
    }
    @media ${device.mobileS} {
        margin-top: -1rem;
    }
    @media ${device.mobileM} {
        margin-top: -1rem;
    }
    @media ${device.mobileL} {
        margin-top: -1rem;
    }
    @media ${device.tablet} {
        margin-top: 0rem;
    }
`

const LiHeaderHamburger = styled.div`
    display:flex;
    z-index: 3; /* Specify a stack order in case you're using a different order for other elements */
    margin-top: -0.5rem;
    background-color:var(--background);
    font-size:1rem;
    justify-content:center;
    @media ${device.mobileS} {
        font-size:2rem;
        margin-top: 1rem;
    }
    @media ${device.mobileM} {
        font-size:2rem;
        margin-top: 1rem;
    }
    @media ${device.mobileL} {
        font-size:2rem;
        margin-top: 1rem;
    }
    @media ${device.tablet} {
        font-size:1rem;
        margin-top: 0;
    }
`

const HambugerBtn = styled.button`
    padding: 1rem;
    background-color:transparent;
    color: var(--text);
    font-family: Arial, Helvetica, sans-serif;
    transition: 0.7s;
    font-size:2rem;
    float:right;
    cursor: pointer;
    border:none;
    &:hover{
        color: var(--accent);
    }
    @media ${device.tablet} {
        display: none;
    }
`

const Overlay = styled.div`
    position: fixed; /* Sit on top of the page content */
    width: 100%; /* Full width (cover the whole page) */
    height: 100%; /* Full height (cover the whole page) */
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: var(--background); /* Black background with opacity */
    z-index: 2; /* Specify a stack order in case you're using a different order for other elements */
    cursor: pointer;
`

const Header = () => {
    const { t } = usePreferences();
    const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(device.tablet).matches);
    const [menuActive, setMenuActive] = useState(false);
    const showMenu = isDesktop || menuActive;

    useEffect(() => {
        const media = window.matchMedia(device.tablet);
        const handleResize = () => { setIsDesktop(media.matches); setMenuActive(false); };
        media.addEventListener('change', handleResize);
        return () => media.removeEventListener('change', handleResize);
    }, []);

    useEffect(() => {
        document.body.style.overflow = !isDesktop && menuActive ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isDesktop, menuActive]);

    const handleSwichMenu = () => setMenuActive(false);

  return (
    <div id='headerPrincipalDiv' className={showMenu ? "divPrincipal overflowHide" : "divPrincipal"}>
        <PreferenceControls />
        <UlHeader>
                <LiHeader>
                    <HambugerBtn aria-label={t("Menu")} aria-expanded={showMenu} onClick={() => setMenuActive(active => !active)}>
                        <FontAwesomeIcon icon={"fa-bars"}></FontAwesomeIcon>
                    </HambugerBtn>
                </LiHeader>
                {
                    (!isDesktop && menuActive) && <Overlay onClick={handleSwichMenu} />
                }
                {
                    showMenu
                    &&
                    <>
                        <LiHeaderHamburger>
                            <Link onClick={handleSwichMenu} to={`/`} className='linkHeader' >{t("Home")}</Link>
                        </LiHeaderHamburger>
                        <LiHeaderHamburger>
                            <Link onClick={handleSwichMenu} to={`/About`} className="linkHeader">{t("About")}</Link>
                        </LiHeaderHamburger>
                        <LiHeaderHamburger>
                            <Link onClick={handleSwichMenu} to={`/Experience`} className='linkHeader' >{t("Experience")}</Link>
                        </LiHeaderHamburger>
                        <LiHeaderHamburger>
                            <Link onClick={handleSwichMenu} to={`/Work`} className='linkHeader' >{t("Projects")}</Link>
                        </LiHeaderHamburger>
                        <LiHeaderHamburger>
                            <Link onClick={handleSwichMenu} to={`/Contact`} className='linkHeader' >{t("Contact")}</Link>
                        </LiHeaderHamburger>
                        <LiHeaderHamburger>
                            <a onClick={handleSwichMenu} href={FabianCV} download="Fabian_Calderon_CV_ATS.pdf"  className='linkHeader'>{t("My CV")}</a>
                        </LiHeaderHamburger>
                    </>
                }
            </UlHeader>
    </div>
  )
}

export default Header
