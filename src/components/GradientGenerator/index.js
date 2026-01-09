import {Component} from 'react'

import GradientDirectionItem from '../GradientDirectionItem'

import {
  ContainerElement,
  HeadingElement,
  InputContainer,
  InputColor,
  GenerateBtn,
  UnorderedList,
} from './styledComponents'

const gradientDirectionsList = [
  {directionId: 'TOP', value: 'top', displayText: 'Top'},
  {directionId: 'BOTTOM', value: 'bottom', displayText: 'Bottom'},
  {directionId: 'RIGHT', value: 'right', displayText: 'Right'},
  {directionId: 'LEFT', value: 'left', displayText: 'Left'},
]
// Write your code here

class GradientGenerator extends Component {
  state = {
    color1: '#8ae323',
    color2: '#014f7b',
    activeDirection: gradientDirectionsList[0].value,
    generateGradientObject: {
      firstColor: '#8ae323',
      secondColor: '#014f7b',
      applyDirection: gradientDirectionsList[0].value,
    },
  }

  onChangeColor1 = event => {
    this.setState({color1: event.target.value})
  }

  onChangeColor2 = event => {
    this.setState({color2: event.target.value})
  }

  onChangeDirection = id => {
    const selectedDirection = gradientDirectionsList.find(
      eachDirection => eachDirection.directionId === id,
    )
    this.setState({activeDirection: selectedDirection.value})
  }

  onClickGenerate = () => {
    const {generateGradientObject, color1, color2, activeDirection} = this.state

    this.setState({
      generateGradientObject: {
        ...generateGradientObject,
        firstColor: color1,
        secondColor: color2,
        applyDirection: activeDirection,
      },
    })
  }

  render() {
    const {color1, color2, activeDirection, generateGradientObject} = this.state
    return (
      <ContainerElement
        direction={generateGradientObject.applyDirection}
        color1={generateGradientObject.firstColor}
        color2={generateGradientObject.secondColor}
        data-testid="gradientGenerator"
      >
        <HeadingElement>Generate a CSS Color Gradient</HeadingElement>
        <HeadingElement as="p" para>
          Choose Direction
        </HeadingElement>
        <UnorderedList>
          {gradientDirectionsList.map(eachDirection => (
            <GradientDirectionItem
              key={eachDirection.directionId}
              direction={eachDirection}
              isActiveDirection={eachDirection.value === activeDirection}
              onChangeDirection={this.onChangeDirection}
            />
          ))}
        </UnorderedList>
        <HeadingElement as="p" para>
          Pick the Colors
        </HeadingElement>
        <UnorderedList as="div">
          <InputContainer>
            <HeadingElement as="p" htmlFor="myColor1">
              {color1}
            </HeadingElement>
            <InputColor
              type="color"
              id="myColor1"
              value={color1}
              onChange={this.onChangeColor1}
            />
          </InputContainer>
          <InputContainer>
            <HeadingElement as="p" htmlFor="myColor2">
              {color2}
            </HeadingElement>
            <InputColor
              type="color"
              id="myColor2"
              value={color2}
              onChange={this.onChangeColor2}
            />
          </InputContainer>
        </UnorderedList>
        <GenerateBtn onClick={this.onClickGenerate}>Generate</GenerateBtn>
      </ContainerElement>
    )
  }
}

export default GradientGenerator
