import styled from "styled-components";

const CardStyled = {
  container: styled.div({
    backgroundColor: 'rgb(23, 91, 41)',
    padding: '8px',
    borderRadius: '4px',
    width: '100px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '8px'
  }),
  title: styled.h4({
    margin: 0,
    width: '100%',
    textAlign: 'center',
  })
}

export default CardStyled;