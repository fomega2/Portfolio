import { usePreferences } from '../context/Preferences';
import React from 'react'
import styled  from 'styled-components'
import { keyframes } from 'styled-components'
import device from './Devices';
import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase, faAddressBook, faProjectDiagram, faUser } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

library.add({faBriefcase, faAddressBook, faProjectDiagram, faUser});

const DivPrincipalPresentation = styled.div`
    display: block;
    text-align:center;
    width: 100%;
    color: var(--text);
    @media ${device.mobileS} {
        margin-top: 20%;
        margin-bottom: 10%;
    }
    @media ${device.mobileM} {
        margin-top: 20%;
        margin-bottom: 10%;
    }
    @media ${device.mobileL} {
        margin-top: 20%;
        margin-bottom: 10%;
    }
    @media ${device.tablet} {
        margin-top: 15%;
        margin-bottom: 10%;
    }
    @media ${device.laptop} {
        margin-top: 10%;
        margin-bottom: 5;
    }
    @media ${device.laptopL} {
        margin-top: 10%;
        margin-bottom: 5%;
    }
`

const Transition = keyframes`
    0% { opacity: 0%}
    100% { opacity: 100%}
`

const DivBlockPresentation = styled.div`
    display: block;
    animation-name:${Transition};
    animation-duration: 2s;
    animation-iteration-count: initial;
`

const DivFlexPresentation = styled.div`
    display: flex;
    justify-content: space-between;
    margin-top: 5%;
    margin-right: 5%;
    margin-left: 5%;
    animation-name:${Transition};
    animation-duration: 2s;
    animation-iteration-count: initial;
    @media ${device.mobileS} {
        display: block;
    }
    @media ${device.mobileM} {
        display: block;
    }
    @media ${device.mobileL} {
        display: block;
    }
    @media ${device.tablet} {
        display: flex;
    }
`

const TextAnimation = keyframes`
 0% { background-position : -500%; color:  var(--background)}
 50% { background-position : 500%; color:  var(--accent) }
 100% { background-position : 500%; color:  var(--background)}
`


const FirstTittle = styled.div`
    position:relative;
    color:  var(--accent);
    font-family: 'Courier New', Courier, monospace;
    font-size: 3rem;
    font-weight: bold;
    margin-bottom:3rem;
    animation-name:${TextAnimation};
    animation-duration: 2s;
    animation-iteration-count: infinite;
    @media ${device.mobileS} {
        margin-bottom:2rem;
        font-size: 1.5rem;
    }
    @media ${device.mobileM} {
        margin-bottom:2rem;
        font-size: 1.5rem;
    }
    @media ${device.mobileL} {
        margin-bottom:2rem;
        font-size: 2rem;
    }
    @media ${device.tablet} {
        margin-bottom:3rem;
        font-size: 3rem;
    }
`

const SecondTittle = styled.h3`
    margin: 0;
    color:  var(--text);
    font-family: Arial, Helvetica, sans-serif;
    font-size: 3rem;
    @media ${device.mobileS} {
        margin-bottom:2rem;
        font-size: 2rem;
    }
    @media ${device.mobileM} {
        margin-bottom:2rem;
        font-size: 2rem;
    }
    @media ${device.mobileL} {
        font-size: 2rem;
    }
    @media ${device.tablet} {
        font-size: 3rem;
    }
`
const Paragraph = styled.h4`
    position: relative;
    margin-top: 1rem;
    width:80%;
    margin-left:10%;
    margin-right:10%;
    color:  var(--text);
    font-family: Arial, Helvetica, sans-serif;
    font-size: 1.3rem;
    text-align: center;
    @media ${device.mobileS} {
        margin-bottom:2rem;
        font-size: 2rem;
    }
    @media ${device.mobileM} {
        margin-bottom:2rem;
        font-size: 2rem;
    }
    @media ${device.mobileL} {
        font-size: 2rem;
    }
    @media ${device.tablet} {
        font-size: 2rem;
        width:80%;
        margin-left:10%;
        margin-right:10%;
    }
`
const LinkInd = styled.a`
    color:  var(--text);
    text-decoration:none;
    cursor: pointer;
    transition: 0.6s;
    z-index:1;
    &:hover{
        color:  var(--accent);
    }
`

const Presentation = () => {
    const { t } = usePreferences();
  return (
    <DivPrincipalPresentation>
        <DivBlockPresentation>
            <FirstTittle>{t("Welcome to my portfolio!")}</FirstTittle>
            <SecondTittle>{t("My name is Fabián!")}</SecondTittle>
            <SecondTittle>{t("I build things for the web!")}</SecondTittle>
            <Paragraph>{t("I'm a Microsoft-certified Full Stack Software Developer from Costa Rica with 5+ years of experience building enterprise web applications, REST APIs, and integrations with C#, .NET, Azure, Angular, and React.")}</Paragraph>
            <Paragraph>{t("Learn more about my experience on")}{" "}
                <LinkInd href='https://www.linkedin.com/in/fabian-calderon-dev/' target={"_blank"}>{t("LinkedIn")}</LinkInd>
            </Paragraph>
        </DivBlockPresentation>
        <DivFlexPresentation>
        <Link to={`Experience`} className="txtRouter">
            <FontAwesomeIcon className='iconRouter' icon="fas fa-briefcase" title={t("Experience")}/>
        </Link>
        <Link to={`Work`} className="txtRouter">
            <FontAwesomeIcon className='iconRouter' icon="fas fa-project-diagram" title={t("Projects")} />
        </Link>
        <Link to={`Contact`} className="txtRouter">
            <FontAwesomeIcon className='iconRouter' icon="fas fa-address-book" title={t("Contact")} />
        </Link>

        </DivFlexPresentation>
    </DivPrincipalPresentation>
  )
}

export default Presentation
