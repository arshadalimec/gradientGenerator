// Style your elements here
import styled from 'styled-components'

export const ContainerElement = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  background-image: ${props =>
    `linear-gradient(to ${props.direction}, ${props.color1}, ${props.color2})`};
`;

export const UnorderedList = styled.ul`
  width:55%;
  display:flex;
  justify-content:space-around;
  align-items:center;
  list-style:none;
  margin-bottom:25px;
`
export const HeadingElement = styled.h1`
color:#ffffff;
align-self:center;
font-size:30px;
`
export const InputContainer = styled.div`
display:flex;
flex-direction:column;
align-items:center;
`
export const InputColor = styled.input`
  appearance: none;
  -webkit-appearance: none;
  padding: 0;
  border-width:1px;
  border-color:#334155;
  border-style:solid;
  width: 100px;
  height: 50px;
  background: none;
  
  /* Remove inner white space in Chrome/Safari */
  &::-webkit-color-swatch-wrapper {
    padding: 0;
  }

  &::-webkit-color-swatch {
    border: none;
  }

  /* Firefox */
  &::-moz-color-swatch {
    border: none;
  }
`

export const GenerateBtn = styled.button`
background-color: #00c9b7;
color:#1e293b;
font-weight:bold;
padding:10px;
border-width:0px;
border-radius:8px;
height:35px;
width:110px;
cursor:pointer;`
