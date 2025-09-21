import { icons } from "../../../icons/icons";
import styled from "styled-components";
import { Icon } from "../../../../components";

const RightAligned = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
`;

const ControlPanelContainer = ({ className }) => {
  return (
    <div className={className}>
      <RightAligned>
        <Icon to="/cart" icon={icons.search} />
        <Icon to="/cart" icon={icons.bag} />
        <Icon to={"/register"} icon={icons.user} />
        <Icon to={"/login"} icon={icons.logOut} />
      </RightAligned>
    </div>
  );
};

export const ControlPanel = styled(ControlPanelContainer)``;
