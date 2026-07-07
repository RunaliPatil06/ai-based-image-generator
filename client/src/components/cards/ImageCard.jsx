import React from "react";
import styled from "styled-components";
import FileSaver from "file-saver";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { DownloadRounded } from "@mui/icons-material";

const Card = styled.div`
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  background: #fff;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0,0,0,0.12);
  }
  &:nth-child(7n + 1) { grid-column: auto/span 2; grid-row: auto/span 2; }
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(26,26,26,0.9) 0%, rgba(26,26,26,0.1) 55%, transparent 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 16px;
  gap: 10px;
  ${Card}:hover & { opacity: 1; }
`;

const Prompt = styled.p`
  font-size: 12px;
  color: #e8e0d5;
  margin: 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Author = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #fff;
`;

const Avatar = styled.div`
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #E07B39;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  color: #fff;
`;

const DlBtn = styled.button`
  background: rgba(255,255,255,0.15);
  backdrop-filter: blur(4px);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 6px;
  padding: 5px 7px;
  cursor: pointer;
  color: #fff;
  display: flex;
  align-items: center;
  transition: background 0.2s;
  &:hover { background: rgba(255,255,255,0.3); }
`;

const ImageCard = ({ item }) => (
  <Card>
    <LazyLoadImage alt={item?.prompt} width="100%" src={item?.photo} style={{ display: "block" }} />
    <Overlay>
      <Prompt>{item?.prompt}</Prompt>
      <Footer>
        <Author>
          <Avatar>{item?.name?.[0]?.toUpperCase()}</Avatar>
          {item?.name}
        </Author>
        <DlBtn onClick={(e) => { e.stopPropagation(); FileSaver.saveAs(item?.photo, "visio-image.jpg"); }}>
          <DownloadRounded style={{ fontSize: 15 }} />
        </DlBtn>
      </Footer>
    </Overlay>
  </Card>
);

export default ImageCard;
