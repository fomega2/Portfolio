import { usePreferences } from '../context/Preferences';
import React from 'react'
import styled, { keyframes } from 'styled-components'
import device from './Devices';

const PrincipalDiv = styled.div`
    display:block;
    width : 100%;
    margin-left : 0%;
    margin-right : 0%;
    margin-bottom: 10%;
    @media ${device.mobileS} {
        width : 70%;
        margin-left : 10%;
        margin-right : 20%;
        margin-top : 25%;
    }
    @media ${device.mobileM} {
        width : 70%;
        margin-left : 10%;
        margin-right : 20%;
        margin-top : 25%;
    }
    @media ${device.mobileL} {
        width : 70%;
        margin-left : 10%;
        margin-right : 20%;
        margin-top : 25%;
    }
    @media ${device.tablet} {
        width : 80%;
        margin-left : 10%;
        margin-right : 10%;
        margin-top : 25%;
    }
    @media ${device.laptop} {
        width : 80%;
        margin-left : 10%;
        margin-right : 10%;
        margin-top : 10%;
    }
    @media ${device.laptopL} {
        width : 70%;
        margin-left : 15%;
        margin-right : 15%;
        margin-top : 10%;
    }
`

const Transition = keyframes`
    0% { opacity: 0%}
    100% { opacity: 100%}
`

const TittleSection = styled.h4`
    margin-bottom:1%;
    color:  var(--accent);
    font-size: 3rem;
    font-weight:bold;
    font-family: Arial, Helvetica, sans-serif;
    text-align: left;
    animation-name:${Transition};
    animation-duration: 2s;
    animation-iteration-count: initial;
    @media ${device.mobileS} {
        font-size: 2.5rem;
    }
    @media ${device.mobileM} {
        font-size: 2.5rem;
    }
    @media ${device.mobileL} {
        font-size: 2.5rem;
    }
    @media ${device.tablet} {
        font-size: 3rem;
    }
    @media ${device.laptop} {
        font-size: 3rem;
    }
    @media ${device.laptopL} {
        font-size: 3rem;
    }
`
const SubTittle1Section = styled.p`
    margin-bottom:1%;
    color:  var(--accent);
    font-size: 1rem;
    font-weight:bold;
    font-family: Arial, Helvetica, sans-serif;
    text-align: left;
    animation-name:${Transition};
    animation-duration: 2s;
    animation-iteration-count: initial;
    @media ${device.tablet} {
        font-size: 1.5rem;
    }
`

const CompanyName = styled.a`
    margin-bottom:1%;
    color:  var(--text);
    font-size: 1.5rem;
    font-weight:bold;
    font-family: Arial, Helvetica, sans-serif;
    text-align: center;
    cursor: pointer;
    transition: 0.6s;
    &:hover{
        color:  var(--accent);
    }
`

const UlTecnologiesList = styled.ul`
    text-align:center;
    box-sizing: border-box;
    padding-left: 1.5rem;
    width:100%;
    animation-name:${Transition};
    animation-duration: 2s;
    animation-iteration-count: initial;
`

const LiTecnologiesList = styled.li`
    margin-top:0.8rem;
    color:var(--text);
    text-size-adjust:inherit;
    font-size:0.9rem;
    font-family: Arial, Helvetica, sans-serif;
    text-align:justify;
    @media ${device.tablet} {
        font-size:1rem;
    }
`

const TittleExp= styled.h2`
    color:  var(--accent);
    font-family: Arial, Helvetica, sans-serif;
    font-size:1.5rem;
    margin-left:1.5rem;
    animation-name:${Transition};
    animation-duration: 2s;
    animation-iteration-count: initial;
`

const Separator= styled.span`
    color:  var(--accent);
    font-family: Arial, Helvetica, sans-serif;
    font-size:1.3rem;
    display: contents;
    margin-bottom: 0%;
    @media ${device.mobileS} {
        display: flex;
        margin-bottom: 2%;
    }
    @media ${device.mobileM} {
        display: flex;
        margin-bottom: 2%;
    }
    @media ${device.mobileL} {
        display: flex;
        margin-bottom: 2%;
    }
    @media ${device.tablet} {
        display: contents;
        margin-bottom: 0%;
    }
`


const roles = [
    {
        company: 'PRIDES', role: 'Software Developer', dates: 'Feb 2024 - Present',
        points: [
            'Maintain and modernize enterprise legacy systems with C#, .NET 8, SQL Server, MVC, and WebForms, improving maintainability and stability.',
            'Develop centralized user management modules and access-control integrations between legacy applications and modern services.',
            'Designed and implemented a ticketing system using Angular, Firebase, and .NET REST APIs.',
            'Create reusable utilities and use OpenAI Codex and GitHub Copilot for code analysis, refactoring, debugging, and implementation.'
        ]
    },
    {
        company: 'CRUX Consultores', role: 'Software Developer', dates: 'May 2023 - Feb 2024',
        points: [
            'Built confidential applications with .NET 6 Worker Services for activity tracking, background processing, and workflow automation.',
            'Designed an orchestration layer integrating REST APIs, digital signatures, SMS and email services, and authentication methods.',
            'Implemented unit tests and validation logic to improve reliability and reduce regression risk; worked with React, Next.js, SQL Server, and Azure.'
        ]
    },
    {
        company: 'Easy Management', role: 'Full Stack Developer', dates: 'Mar 2021 - May 2023',
        points: [
            'Developed a billing and flight data system for CETAC (Costa Rican civil aviation) using .NET 5, Entity Framework, MVC, and jQuery.',
            'Delivered backend APIs and frontend functionality for projects supporting the Judiciary of Costa Rica.',
            'Modernized ERP modules using .NET 5-6, WebForms, MVC, SQL Server, Bootstrap, and reusable frontend components.'
        ]
    }
];

const Experience = () => {
    const { t } = usePreferences();
    return (
    <PrincipalDiv>
        <TittleSection>{t("Experience")}</TittleSection>
        {roles.map(({ company, role, dates, points }) => (
            <section key={company} style={{ marginBottom: '3rem' }}>
                <SubTittle1Section>{t(role)} {t("at")} <CompanyName as="span">{company}</CompanyName></SubTittle1Section>
                <LiTecnologiesList as="p">{t(dates)}</LiTecnologiesList>
                <UlTecnologiesList>
                    {points.map(point => <LiTecnologiesList key={point}>{t(point)}</LiTecnologiesList>)}
                </UlTecnologiesList>
            </section>
        ))}
        <TittleExp>{t("Technical Skills")}</TittleExp>
        <UlTecnologiesList>
            <LiTecnologiesList><Separator>{t("Backend:")}</Separator>{' '}{t("C#, .NET 5-8, .NET Core, .NET Framework, ASP.NET MVC, REST APIs, Worker Services, Entity Framework / EF Core, Dapper.")}</LiTecnologiesList>
            <LiTecnologiesList><Separator>{t("Frontend:")}</Separator>{' '}{t("Angular, React, Next.js, JavaScript, Razor Pages, WebForms, jQuery, Bootstrap.")}</LiTecnologiesList>
            <LiTecnologiesList><Separator>{t("Data & reporting:")}</Separator>{' '}{t("SQL Server, stored procedures, query optimization, Firebase Realtime Database, SSRS.")}</LiTecnologiesList>
            <LiTecnologiesList><Separator>{t("Cloud & DevOps:")}</Separator>{' '}{t("Microsoft Azure, App Service, Virtual Machines, Azure DevOps, Git, CI/CD pipelines.")}</LiTecnologiesList>
            <LiTecnologiesList><Separator>{t("Engineering:")}</Separator>{' '}{t("Agile, Scrum, requirements analysis, user stories, unit testing, authentication and authorization, digital signatures, OpenAI Codex, GitHub Copilot.")}</LiTecnologiesList>
        </UlTecnologiesList>
        <TittleExp>{t("Certifications")}</TittleExp>
        <UlTecnologiesList>
            <LiTecnologiesList>
                <a className="credentialLink" href="https://learn.microsoft.com/en-us/users/fabincaldernvindas-2114/credentials/1200d2dd30e35363" target="_blank" rel="noopener noreferrer">{t("Microsoft Certified: Azure AI Cloud Developer Associate (AI-200) ↗")}</a>
                <p>{t("Microsoft · Nov 2026 - Nov 2027")}</p>
            </LiTecnologiesList>
            <LiTecnologiesList>{t("Scrum Fundamentals Certified (SFC) · VMEdu · Mar 2023")}</LiTecnologiesList>
        </UlTecnologiesList>
        <TittleExp>{t("Education")}</TittleExp>
        <UlTecnologiesList>
            <LiTecnologiesList>{t("Bachelor of Systems Engineering · San Isidro Labrador International University · 2020")}</LiTecnologiesList>
            <LiTecnologiesList>{t("Bachelor’s Degree in Teaching with an Emphasis in Systems Engineering · Castro Carazo University · 2021")}</LiTecnologiesList>
        </UlTecnologiesList>
    </PrincipalDiv>
);
};

export default Experience
