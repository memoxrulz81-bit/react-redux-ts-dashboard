import { User } from "../types/user";
import { useAppDispatch } from "../app/hooks";
import { deleteUser } from "./users/usersSlice";

interface Props {
  user: User;
}

function UserItem({ user }: Props) {
  const dispatch = useAppDispatch();

  return (
    <div>
      <span>{user.name}</span>
      <button onClick={() => dispatch(deleteUser(user.id))}>
        Eliminar
      </button>
    </div>
  );
}

export default UserItem;