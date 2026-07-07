import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import TextInput from "../Input/TextInput";
import { CreatePost, GenerateImageFromPrompt } from "../../api";

const Form = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
  justify-content: center;
`;

const Header = styled.div``;

const Tag = styled.div`
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #E07B39;
  margin-bottom: 8px;
`;

const Title = styled.h2`
  font-family: "Playfair Display", serif;
  font-size: 32px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 6px;
  letter-spacing: -0.5px;
`;

const Sub = styled.p`
  font-size: 14px;
  color: #6b6560;
  margin: 0;
  line-height: 1.5;
`;

const Fields = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Hint = styled.p`
  font-size: 12px;
  color: #9b9490;
  margin: 0;
  line-height: 1.6;
  padding: 12px 14px;
  background: #EDE8DF;
  border-radius: 8px;
  border-left: 3px solid #E07B39;
`;

const ErrorMsg = styled.div`
  font-size: 13px;
  color: #c0392b;
  background: #fdf0ee;
  border-radius: 8px;
  padding: 10px 14px;
  border-left: 3px solid #c0392b;
`;

const Actions = styled.div`
  display: flex;
  gap: 12px;
`;

const Btn = styled.button`
  flex: 1;
  font-family: "DM Sans", sans-serif;
  font-size: 14px;
  font-weight: 600;
  padding: 13px 20px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  border: ${({ outline }) => outline ? "1.5px solid #1a1a1a" : "none"};
  background: ${({ outline }) => outline ? "transparent" : "#1a1a1a"};
  color: ${({ outline }) => outline ? "#1a1a1a" : "#fff"};
  opacity: ${({ disabled }) => disabled ? 0.4 : 1};
  cursor: ${({ disabled }) => disabled ? "not-allowed" : "pointer"};
  &:hover:not(:disabled) { opacity: 0.8; transform: translateY(-1px); }
`;

const GenerateImage = ({
  createPostLoading, setcreatePostLoading,
  generateImageLoading, setGenerateImageLoading,
  post, setPost,
}) => {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const generateImage = async () => {
    setGenerateImageLoading(true);
    setError("");
    await GenerateImageFromPrompt({ prompt: post.prompt })
      .then((res) => {
        setPost({ ...post, photo: `data:image/jpeg;base64,${res?.data?.photo}` });
        setGenerateImageLoading(false);
      })
      .catch((err) => {
        setError(err?.response?.data?.message || "Failed to generate image");
        setGenerateImageLoading(false);
      });
  };

  const createPost = async () => {
    setcreatePostLoading(true);
    setError("");
    await CreatePost(post)
      .then(() => { navigate("/"); setcreatePostLoading(false); })
      .catch((err) => {
        setError(err?.response?.data?.message || "Failed to share image");
        setcreatePostLoading(false);
      });
  };

  return (
    <Form>
      <Header>
        <Tag>New Creation</Tag>
        <Title>Describe your vision</Title>
        <Sub>Write a detailed prompt and let AI generate your image.</Sub>
      </Header>
      <Fields>
        <TextInput
          label="Your Name"
          placeholder="e.g. Jordan"
          name="name"
          value={post.name}
          handelChange={(e) => setPost({ ...post, name: e.target.value })}
        />
        <TextInput
          label="Prompt"
          placeholder="A misty mountain range at golden hour, oil painting style..."
          name="prompt"
          textArea
          rows="7"
          value={post.prompt}
          handelChange={(e) => setPost({ ...post, prompt: e.target.value })}
        />
        {error && <ErrorMsg>{error}</ErrorMsg>}
        <Hint>
          Tip: Include subject, style, lighting, and mood for best results. e.g. "A lone lighthouse on rocky cliffs, stormy sea, dramatic lighting, digital art."
        </Hint>
      </Fields>
      <Actions>
        <Btn
          disabled={!post.prompt || generateImageLoading}
          onClick={!post.prompt || generateImageLoading ? undefined : generateImage}
        >
          {generateImageLoading ? "Generating..." : "Generate Image"}
        </Btn>
        <Btn
          outline
          disabled={!post.name || !post.photo || !post.prompt || createPostLoading}
          onClick={!post.name || !post.photo || !post.prompt || createPostLoading ? undefined : createPost}
        >
          {createPostLoading ? "Sharing..." : "Share to Gallery"}
        </Btn>
      </Actions>
    </Form>
  );
};

export default GenerateImage;
