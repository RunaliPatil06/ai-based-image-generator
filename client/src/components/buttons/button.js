import { CircularProgress } from "@mui/material";
import React from "react";
import styled from "styled-components";

const Btn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 11px 22px;
  border-radius: 9px;
  font-size: 14px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
  ${({ flex }) => flex && "flex: 1;"}

  ${({ type }) =>
    type === "secondary"
      ? `
    background: transparent;
    border: 1px solid #2a2a2a;
    color: #f1f1f1;
  `
      : `
    background: linear-gradient(135deg, #a855f7, #ec4899);
    color: #fff;
  `}

  ${({ isDisabled }) => isDisabled && "opacity: 0.4; cursor: not-allowed;"}
  ${({ isLoading }) => isLoading && "opacity: 0.75; cursor: not-allowed;"}

  &:hover:not([disabled]) {
    transform: translateY(-1px);
    opacity: 0.9;
  }
`;

const button = ({ text, isLoading, isDisabled, leftIcon, rightIcon, type, onClick, flex }) => (
  <Btn
    onClick={() => !isDisabled && !isLoading && onClick()}
    isDisabled={isDisabled}
    isLoading={isLoading}
    type={type}
    flex={flex}
  >
    {isLoading ? (
      <CircularProgress style={{ width: 16, height: 16, color: "inherit" }} />
    ) : leftIcon}
    {text}
    {isLoading && "..."}
    {rightIcon}
  </Btn>
);

export default button;
