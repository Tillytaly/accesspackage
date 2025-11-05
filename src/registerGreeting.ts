import React from "react";
import ReactDOM from "react-dom/client";
import ReactToWebComponent from "react-to-webcomponent";
import Greeting from "./Greeting";

const GreetingElement = ReactToWebComponent(Greeting, React, ReactDOM);
customElements.define("greeting-element", GreetingElement);
