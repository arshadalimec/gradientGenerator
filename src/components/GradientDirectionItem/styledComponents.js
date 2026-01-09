// Style your elements here
import styled from 'styled-components'

export const DirectionBtn = styled.button`
background-color: #ffffff;
color:#1e293b;
padding:10px;
height:40px;
width:110px;
border-width:1px;
border-radius:8px;
font-family:"Roboto";
opacity:${props => (props.active ? 1: 0.5)};
cursor:pointer;`
