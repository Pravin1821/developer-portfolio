import aws from "../assets/svg/skills/aws.svg";
import cicd from "../assets/svg/skills/cicd.svg";
import css from "../assets/svg/skills/css.svg";
import cursor from "../assets/svg/skills/cursor.svg";
import docker from "../assets/svg/skills/docker.svg";
import expressjs from "../assets/svg/skills/expressjs.svg";
import git from "../assets/svg/skills/git.svg";
import github from "../assets/svg/skills/github.svg";
import html from "../assets/svg/skills/html.svg";
import java from "../assets/svg/skills/java.svg";
import javascript from "../assets/svg/skills/javascript.svg";
import mongoDB from "../assets/svg/skills/mongoDB.svg";
import mysql from "../assets/svg/skills/mysql.svg";
import nodejs from "../assets/svg/skills/nodejs.svg";
import ollama from "../assets/svg/skills/ollama.svg";
import postgresql from "../assets/svg/skills/postgresql.svg";
import postman from "../assets/svg/skills/postman.svg";
import react from "../assets/svg/skills/react.svg";
import render from "../assets/svg/skills/render.svg";
import restapi from "../assets/svg/skills/restapi.svg";
import sqlite from "../assets/svg/skills/sqlite.svg";
import tailwind from "../assets/svg/skills/tailwind.svg";
import typescript from "../assets/svg/skills/typescript.svg";
import vercel from "../assets/svg/skills/vercel.svg";
import vscode from "../assets/svg/skills/vscode.svg";

export const skillsImage = (skill) => {
  const skillID = skill.toLowerCase();
  switch (skillID) {
    case "aws":
    case "aws (ec2)":
      return aws;
    case "ci/cd":
      return cicd;
    case "css":
      return css;
    case "cursor":
    case "cursor ai":
      return cursor;
    case "docker":
      return docker;
    case "express":
    case "expressjs":
    case "express.js":
      return expressjs;
    case "git":
      return git;
    case "github":
      return github;
    case "html":
      return html;
    case "java":
      return java;
    case "javascript":
      return javascript;
    case "mongodb":
      return mongoDB;
    case "mysql":
      return mysql;
    case "node js":
    case "nodejs":
    case "node.js":
      return nodejs;
    case "ollama":
      return ollama;
    case "postgresql":
      return postgresql;
    case "postman":
      return postman;
    case "react":
    case "reactjs":
    case "react.js":
      return react;
    case "render":
      return render;
    case "rest api":
    case "rest apis":
      return restapi;
    case "sqlite":
      return sqlite;
    case "tailwind":
    case "tailwind css":
    case "tailwindcss":
      return tailwind;
    case "typescript":
      return typescript;
    case "vercel":
      return vercel;
    case "vs code":
    case "vscode":
      return vscode;
    default:
      return undefined;
  }
};
