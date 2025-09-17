import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styled from "styled-components";
import { Link } from "react-router-dom";

const IconContainer = ({ to = "/", icon, className }) => {
  return (
    <Link to={to} className={className}>
      <FontAwesomeIcon icon={icon} />
    </Link>
  );
};

export const Icon = styled(IconContainer)`
  color: var(--color-silver);
  font-size: 1.5rem;
  transition: all 0.3s ease-in-out;

  &:hover {
    color: var(--color-platinum);
    transform: scale(110%);
  }
`;
