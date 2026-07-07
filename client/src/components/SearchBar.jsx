import React from "react";
import styled from "styled-components";

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: #fff;
  border: 1px solid #E0D9CF;
  border-radius: 8px;
  padding: 10px 16px;
  width: 100%;
  max-width: 400px;
  transition: border-color 0.2s, box-shadow 0.2s;
  &:focus-within {
    border-color: #1a1a1a;
    box-shadow: 0 0 0 3px rgba(26,26,26,0.06);
  }
`;

const Input = styled.input`
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-family: "DM Sans", sans-serif;
  font-size: 14px;
  color: #1a1a1a;
  &::placeholder { color: #9b9490; }
`;

const SearchBar = ({ search, handleChange }) => (
  <Wrapper>
    <span style={{ color: "#9b9490", fontSize: 16 }}>⌕</span>
    <Input
      type="text"
      placeholder="Search prompts or authors..."
      value={search}
      onChange={handleChange}
    />
  </Wrapper>
);

export default SearchBar;
