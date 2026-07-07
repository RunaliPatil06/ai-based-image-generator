import React from "react";
import styled, { keyframes } from "styled-components";

const shimmer = keyframes`
  0% { background-position: -400px 0; }
  100% { background-position: 400px 0; }
`;

const Container = styled.div`
  border-radius: 12px;
  overflow: hidden;
  background: #EDE8DF;
  min-height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 14px;
  border: 1.5px dashed #C8BFB0;
  position: relative;
`;

const LoadingBox = styled.div`
  width: 100%;
  height: 100%;
  min-height: 420px;
  background: linear-gradient(90deg, #EDE8DF 25%, #E5DDD0 50%, #EDE8DF 75%);
  background-size: 800px 100%;
  animation: ${shimmer} 1.5s infinite linear;
  border-radius: 12px;
`;

const Placeholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  color: #9b9490;
`;

const PlaceholderIcon = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 12px;
  background: #E0D9CF;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
`;

const PlaceholderText = styled.p`
  font-size: 14px;
  color: #9b9490;
  margin: 0;
  text-align: center;
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
  display: block;
`;

const GeneratedImageCard = ({ src, loading }) => (
  <Container>
    {loading ? (
      <LoadingBox />
    ) : src ? (
      <Image src={src} alt="generated" />
    ) : (
      <Placeholder>
        <PlaceholderIcon>🎨</PlaceholderIcon>
        <PlaceholderText>Your image will<br />appear here</PlaceholderText>
      </Placeholder>
    )}
  </Container>
);

export default GeneratedImageCard;
