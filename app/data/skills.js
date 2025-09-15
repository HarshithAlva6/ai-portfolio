import { FaReact, FaNodeJs, FaAws, FaPython, FaDatabase, FaGitAlt, FaDocker, FaHtml5, FaCss3Alt, FaJsSquare, FaJava, FaGithub, FaGitlab, FaFigma, FaCode, FaTools } from "react-icons/fa";
import EC2Icon from 'react-aws-icons/dist/aws/logo/EC2';
import S3Icon from 'react-aws-icons/dist/aws/logo/S3';
import AWSLambda from 'react-aws-icons/dist/aws/logo/Lambda';
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiMongodb, SiPostgresql, SiGo, SiRedux, SiKubernetes, SiMysql, SiRedis, SiJest, SiSelenium, SiTerraform, SiGraphql, SiApachekafka, SiSupabase } from "react-icons/si";
import { LangChain, Zapier, Copilot } from '@lobehub/icons';
import { FaExchangeAlt } from "react-icons/fa";

export const skillCategories = [
  {
    label: "Programming Languages",
    skills: [
      { name: "Go", icon: <SiGo className="text-blue-400" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-400" /> },
      { name: "Python", icon: <FaPython className="text-yellow-400" /> },
      { name: "JavaScript", icon: <FaJsSquare className="text-yellow-300" /> },
      { name: "Java", icon: <FaJava className="text-red-400" /> },
      { name: "HTML5", icon: <FaHtml5 className="text-orange-400" /> },
      { name: "CSS3", icon: <FaCss3Alt className="text-blue-300" /> },
    ],
  },
  {
    label: "Web Frameworks / Libraries",
    skills: [
      { name: "ReactJS", icon: <FaReact className="text-cyan-400" /> },
      { name: "NextJS", icon: <SiNextdotjs className="text-white" /> },
      { name: "NodeJS", icon: <FaNodeJs className="text-green-400" /> },
      { name: "Flask", icon: <FaCode className="text-gray-200" /> },
      { name: "Spring Boot", icon: <FaCode className="text-green-500" /> },
      { name: "Redux", icon: <SiRedux className="text-purple-400" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-300" /> },
    ],
  },
  {
    label: "Cloud & DevOps",
    skills: [
      { name: "EC2", icon: <EC2Icon style={{ width: 32, height: 32 }} /> },
      { name: "S3", icon: <S3Icon style={{ width: 32, height: 32 }} /> },
      { name: "Lambda", icon: <AWSLambda style={{ width: 32, height: 32 }} /> },
      { name: "RDS", icon: <FaDatabase className="text-blue-200" /> },
      { name: "Docker", icon: <FaDocker className="text-blue-300" /> },
      { name: "Kubernetes", icon: <SiKubernetes className="text-blue-400" /> },
      { name: "GitLab Actions", icon: <FaGitlab className="text-orange-400" /> },
      { name: "GitHub Actions", icon: <FaGithub className="text-gray-200" /> },
    ],
  },
  {
    label: "Databases & Testing",
    skills: [
      { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
      { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-400" /> },
      { name: "Supabase", icon: <SiSupabase className="text-green-400" /> },
      { name: "MySQL", icon: <SiMysql className="text-blue-400" /> },
      { name: "Redis", icon: <SiRedis className="text-red-400" /> },
      { name: "Jest", icon: <SiJest className="text-pink-400" /> },
      { name: "Selenium", icon: <SiSelenium className="text-green-400" /> },
      { name: "Terraform", icon: <SiTerraform className="text-purple-400" /> },
    ],
  },
  {
    label: "Tools & Technologies",
    skills: [
      { name: "GraphQL", icon: <SiGraphql className="text-pink-400" /> },
      { name: "WebSockets", icon: <FaExchangeAlt className="text-blue-400" /> },
      { name: "Kafka", icon: <SiApachekafka className="text-black" /> },
      { name: "CMS", icon: <FaDatabase className="text-blue-200" /> },
      { name: "Figma", icon: <FaFigma className="text-pink-400" /> },
      { name: "Copilot", icon: <Copilot className="text-green-400" /> },
      { name: "LangChain", icon: <LangChain className="text-blue-400" /> },
      { name: "Zapier", icon: <Zapier className="text-yellow-400" /> },
    ],
  },
];
