import React from "react";
import styled from "styled-components";
import { useLocation, useNavigate } from "react-router";

const Nav = styled.nav`
  background: #fff;
  border-bottom: 1px solid #E0D9CF;
  padding: 0 48px;
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 100;
  @media (max-width: 600px) { padding: 0 20px; }
`;

const Logo = styled.div`
  font-family: "Playfair Display", serif;
  font-size: 22px;
  font-weight: 700;
  color: #1a1a1a;
  cursor: pointer;
  letter-spacing: -0.3px;
  span { color: #E07B39; }
`;

const NavRight = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`;

const NavLink = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #6b6560;
  cursor: pointer;
  transition: color 0.2s;
  &:hover { color: #1a1a1a; }
`;

const NavBtn = styled.button`
  font-family: "DM Sans", sans-serif;
  font-size: 13px;
  font-weight: 600;
  padding: 9px 20px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  border: ${({ outline }) => outline ? "1.5px solid #1a1a1a" : "none"};
  background: ${({ outline }) => outline ? "transparent" : "#1a1a1a"};
  color: ${({ outline }) => outline ? "#1a1a1a" : "#fff"};
  &:hover { opacity: 0.8; }
`;

const Navbar = () => {
  const navigate = useNavigate();
  const isPost = useLocation().pathname === "/post";

  return (
    <Nav>
      <Logo onClick={() => navigate("/")}>imageX<span>.</span></Logo>
      <NavRight>
        {isPost ? (
          <>
            <NavLink onClick={() => navigate("/")}>Gallery</NavLink>
            <NavBtn outline onClick={() => navigate("/")}>← Back</NavBtn>
          </>
        ) : (
          <>
            <NavBtn onClick={() => navigate("/post")}>+ Create</NavBtn>
          </>
        )}
      </NavRight>
    </Nav>
  );
};

export default Navbar;
