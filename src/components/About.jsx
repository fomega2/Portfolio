import { usePreferences } from '../context/Preferences';
import React from 'react'
import styled from 'styled-components'
import device from './Devices';

const PrincipalDiv = styled.div`
    display:block;
    width : 80%;
    margin-left : 10%;
    margin-right : 10%;
    margin-bottom: 10%;
    margin-top: 0%;
    @media ${device.mobileS} {
        margin-left : 20%;
        margin-right : 20%;
        width : 60%;
        margin-bottom: 20%;
        margin-top: 25%;
    }
    @media ${device.mobileM} {
        margin-left : 20%;
        margin-right : 20%;
        width : 60%;
        margin-bottom: 20%;
        margin-top: 25%;
    }
    @media ${device.mobileL} {
        margin-left : 20%;
        margin-right : 20%;
        width : 60%;
        margin-bottom: 20%;
        margin-top: 25%;
    }
    @media ${device.tablet} {
        margin-left : 10%;
        margin-right : 10%;
        width : 80%;
        margin-bottom: 10%;
        margin-top: 2%;
    }
    @media ${device.laptop} {
        margin-left : 10;
        margin-right : 10%;
        width : 80%;
        margin-bottom: 10%;
        margin-top: 0%;
    }
`

const TittleSection = styled.h4`
    margin-bottom:1%;
    color:  var(--accent);
    font-size: 1.5rem;
    font-weight:bold;
    font-family: Arial, Helvetica, sans-serif;
    @media ${device.tablet} {
        font-size: 2rem;
    }
`

const ContainerDiv = styled.div`
    display:block;
    @media ${device.mobileL} {
        display: flex;
    }
    @media ${device.tablet} {
        display: block;
    }
    @media ${device.laptop} {
        display: flex;
    }
`

const AboutText = styled.div`
    width:100%;
    color: var(--text);
    font-family: Arial, Helvetica, sans-serif;
    font-weight: 500;
    text-align: justify;
    font-size: 0.8rem;
    @media ${device.mobileL} {
        width:100%;
        font-size: 0.8rem;
    }
    @media ${device.tablet} {
        width:100%;
        font-size: 1rem;
    }
    @media ${device.laptop} {
        width:100%;
        font-size: 1.3rem;
    }
`

const ProfileImg = styled.img`
    margin-left: 15%;
    border-radius:0.5rem;
    border-style:solid;
    opacity:70%;
    transition: 0.6s;
    &:hover{
        opacity:100%
    }
    @media ${device.mobileS} {
        margin-left: 5%;
        width:90%;
    }
    @media ${device.mobileM} {
        margin-left: 5%;
        width:90%;
    }
    @media ${device.mobileL} {
        margin-left: 5%;
        width:90%;
    }
    @media ${device.tablet} {
        margin-left: 25%;
        width:auto;
    }
    @media ${device.laptop} {
        width:auto;
        height:100%;
    }
`
const DivTecnologiesList = styled.div`
    width:100%;
    display:flex;
    flex-wrap:wrap;
`
const UlTecnologiesList = styled.ul`

`
const LiTecnologiesList = styled.li`
    color:var(--text);
`

const About = () => {
    const { t } = usePreferences();
  return (
    <PrincipalDiv>
        <TittleSection>{t("About Me")}</TittleSection>
        <ContainerDiv>
            <AboutText>{t("I’m Fabián Calderón Vindas, a Microsoft-certified Full Stack Software Developer from Costa Rica with 5+ years of experience.")}<br /><br />{t("I build enterprise web applications, REST APIs, backend services, and integrations using C#, .NET, SQL Server, Angular, React, and Microsoft Azure.")}<br /><br />{t("My experience includes legacy system modernization, authentication and authorization, process automation, and software delivery for enterprise and Costa Rican public-sector projects. I currently work as a Software Developer at PRIDES.")}<br /><br />{t("My background includes Systems Engineering and a degree in Teaching with an Emphasis in Systems Engineering.")}<br /><br />{t("Technologies I work with:")}<DivTecnologiesList>
                    <UlTecnologiesList>
                        <LiTecnologiesList>{t("C# / .NET 5-8")}</LiTecnologiesList>
                        <LiTecnologiesList>{t("SQL Server")}</LiTecnologiesList>
                        <LiTecnologiesList>{t("Microsoft Azure")}</LiTecnologiesList>
                    </UlTecnologiesList>
                    <UlTecnologiesList>
                        <LiTecnologiesList>{t("Angular")}</LiTecnologiesList>
                        <LiTecnologiesList>{t("React / Next.js")}</LiTecnologiesList>
                        <LiTecnologiesList>{t("JavaScript")}</LiTecnologiesList>
                    </UlTecnologiesList>
                </DivTecnologiesList>
            </AboutText>

        </ContainerDiv>

    </PrincipalDiv>
  )
}

export default About
