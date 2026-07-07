import React from "react";
import styled from "styled-components";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

const Label = styled.label`
  font-size: 11px;
  font-weight: 600;
  color: #6b6560;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const InputWrap = styled.div`
  background: #fff;
  border: 1px solid #E0D9CF;
  border-radius: 8px;
  padding: 12px 14px;
  transition: border-color 0.2s, box-shadow 0.2s;
  &:focus-within {
    border-color: #1a1a1a;
    box-shadow: 0 0 0 3px rgba(26,26,26,0.06);
  }
`;

const Input = styled.input`
  width: 100%;
  font-family: "DM Sans", sans-serif;
  font-size: 14px;
  color: #1a1a1a;
  border: none;
  outline: none;
  background: transparent;
  resize: vertical;
  line-height: 1.5;
  &::placeholder { color: #9b9490; }
`;

const TextInput = ({ label, placeholder, name, value, handelChange, textArea, rows }) => (
  <Container>
    <Label>{label}</Label>
    <InputWrap>
      <Input
        as={textArea ? "textarea" : "input"}
        name={name}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={handelChange}
      />
    </InputWrap>
  </Container>
);

export default TextInput;
