import { icons } from "../../../icons/icons";
import styled from "styled-components";
import { Button, Icon } from "../../../../components";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../../../store";

const RightAligned = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
`;

const ControlPanelContainer = ({ className }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, session } = useSelector((state) => state.authorization);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <div className={className}>
      <RightAligned>
        <Icon to="/cart" icon={icons.search} />
        <Icon to="/cart" icon={icons.bag} />
        {user ? (
          <div className="user__info">
            <div className="user__login">{user.login}</div>
            <button onClick={handleLogout}>
              <Icon to={"/"} icon={icons.logOut} />
            </button>
          </div>
        ) : (
          <Icon to={"/login"} icon={icons.user} />
        )}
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
