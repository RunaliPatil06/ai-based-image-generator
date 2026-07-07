import React, { useEffect, useState } from "react";
import styled from "styled-components";
import SearchBar from "../components/SearchBar";
import ImageCard from "../components/cards/ImageCard";
import { GetPosts } from "../api";
import { CircularProgress } from "@mui/material";

const Page = styled.div`
  height: 100%;
  overflow-y: auto;
  background: #F5F0E8;
`;

const Hero = styled.div`
  padding: 72px 48px 48px;
  max-width: 1300px;
  margin: 0 auto;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 40px 20px 32px;
  }
`;

const HeroLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Tag = styled.div`
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #E07B39;
`;

const Title = styled.h1`
  font-family: "Playfair Display", serif;
  font-size: 52px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;
  line-height: 1.1;
  letter-spacing: -1.5px;
  @media (max-width: 768px) { font-size: 36px; }
`;

const Sub = styled.p`
  font-size: 15px;
  color: #6b6560;
  margin: 0;
  max-width: 400px;
  line-height: 1.6;
`;

const Divider = styled.div`
  height: 1px;
  background: #E0D9CF;
  max-width: 1300px;
  margin: 0 auto;
`;

const Content = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  padding: 32px 48px 80px;
  display: flex;
  flex-direction: column;
  gap: 28px;
  @media (max-width: 768px) { padding: 24px 20px 60px; }
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`;

const Count = styled.div`
  font-size: 13px;
  color: #6b6560;
`;

const Grid = styled.div`
  display: grid;
  gap: 14px;
  @media (min-width: 1200px) { grid-template-columns: repeat(4, 1fr); }
  @media (min-width: 640px) and (max-width: 1199px) { grid-template-columns: repeat(3, 1fr); }
  @media (max-width: 639px) { grid-template-columns: repeat(2, 1fr); }
`;

const Empty = styled.div`
  text-align: center;
  padding: 80px 0;
  color: #6b6560;
  font-size: 15px;
`;

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    setLoading(true);
    GetPosts()
      .then((res) => { setPosts(res?.data?.data); setFiltered(res?.data?.data); setLoading(false); })
      .catch((err) => { setError(err?.response?.data?.message); setLoading(false); });
  }, []);

  useEffect(() => {
    if (!search) { setFiltered(posts); return; }
    setFiltered(posts.filter((p) =>
      p?.prompt?.toLowerCase().includes(search.toLowerCase()) ||
      p?.name?.toLowerCase().includes(search.toLowerCase())
    ));
  }, [search, posts]);

  return (
    <Page>
      <Hero>
        <HeroLeft>
          <Tag>Community Gallery</Tag>
          <Title>AI-Generated<br />Artwork</Title>
          <Sub>Explore images created by our community using text prompts and AI.</Sub>
        </HeroLeft>
      </Hero>
      <Divider />
      <Content>
        <TopBar>
          <SearchBar search={search} handleChange={(e) => setSearch(e.target.value)} />
          {!loading && <Count>{filtered.length} image{filtered.length !== 1 ? "s" : ""}</Count>}
        </TopBar>
        {error && <div style={{ color: "#E07B39", fontSize: 14 }}>{error}</div>}
        {loading ? (
          <div style={{ display: "flex", justifyContent: "center", padding: "60px 0" }}>
            <CircularProgress style={{ color: "#E07B39" }} />
          </div>
        ) : filtered.length > 0 ? (
          <Grid>
            {filtered.slice().reverse().map((item, i) => <ImageCard key={i} item={item} />)}
          </Grid>
        ) : (
          <Empty>No images yet — be the first to create one.</Empty>
        )}
      </Content>
    </Page>
  );
};

export default Home;
