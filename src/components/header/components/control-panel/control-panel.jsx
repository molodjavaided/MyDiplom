import { icons } from "../../../icons/icons";
import styled from "styled-components";
import { Icon } from "../../../../components";
import { useSelector } from "react-redux";

const RightAligned = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
`;

const ControlPanelContainer = ({ className }) => {
  const cart = useSelector((state) => state.cart);

  return (
    <div className={className}>
      <RightAligned>
        <Icon to="/cart" icon={icons.bag} count={cart.totalQuantity} />

        <Icon to={"/login"} icon={icons.user} />
      </RightAligned>
    </div>
  );
};

export const ControlPanel = styled(ControlPanelContainer)`
  .user__info {
    display: flex;
    align-items: center;
    & button {
      background-color: inherit;
      border: none;
    }
  }
  .user__login {
    color: #fff;
  }
`;
