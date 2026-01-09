// Write your code here

import {DirectionBtn} from './styledComponents'

const GradientDirectionItem = props => {
  const {direction, isActiveDirection, onChangeDirection} = props
  const {displayText, directionId} = direction
  console.log(displayText)

  const changeDirection = () => {
    onChangeDirection(directionId)
  }

  return (
    <li>
      <DirectionBtn active={isActiveDirection} onClick={changeDirection}>
        {displayText}
      </DirectionBtn>
    </li>
  )
}

export default GradientDirectionItem
