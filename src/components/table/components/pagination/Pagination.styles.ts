import styled from "styled-components";

const PaginationStyled = {
  container: styled.div({
    display: 'flex',
    gap: '12px',
    justifyContent: 'flex-end',
    padding: '12px',  
  }),
  icon: styled.button({
    backgroundColor: 'rgba(70, 98, 68, 0.95)',
    width: '40px',
    height: '40px',
    borderRadius: '20px',
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    '&:disabled': {
      backgroundColor: 'rgba(145, 146, 145, 0.95)',
      cursor: 'default',
    }
  }),
}

export default PaginationStyled;