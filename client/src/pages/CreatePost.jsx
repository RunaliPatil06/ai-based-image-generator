import React, { useState } from "react";
import styled from "styled-components";
import GenerateImage from "../components/form/GenerateImage";
import GeneratedImageCard from "../components/cards/GeneratedImageCard";

const Page = styled.div`
  height: 100%;
  overflow-y: auto;
  background: #F5F0E8;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px;
  @media (max-width: 768px) { padding: 24px 20px; }
`;

const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  width: 100%;
  max-width: 1060px;
  @media (max-width: 768px) { grid-template-columns: 1fr; gap: 28px; -}
`;

const CreatePost = () => {
  const [generateImageLoading, setGenerateImageLoading] = useState(false);
  const [createPostLoading, setcreatePostLoading] = useState(false);
  const [post, setPost] = useState({ name: "", prompt: "", photo: "" });

  return (
    <Page>
      <Wrapper>
        <GenerateImage
          createPostLoading={createPostLoading}
          setcreatePostLoading={setcreatePostLoading}
          generateImageLoading={generateImageLoading}
          setGenerateImageLoading={setGenerateImageLoading}
          post={post}
          setPost={setPost}
        />
        <GeneratedImageCard loading={generateImageLoading} src={post.photo} />
      </Wrapper>
    </Page>
  );
};

export default CreatePost;
