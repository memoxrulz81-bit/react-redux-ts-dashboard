import { useEffect } from "react";
import { fetchUsers, addUser } from "./usersSlice";
import UserItem from "./UserItem";
import { useAppDispatch, useAppSelector } from "../../app/hooks";

function UsersPage() {
  const dispatch = useAppDispatch();
  const users = useAppSelector(state => state.users.list);
  const status = useAppSelector(state => state.users.status);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div>
      <h1>Usuarios</h1>

      <button onClick={() =>
        dispatch(addUser({ id: Date.now(), name: "Nuevo Usuario" }))
      }>
        Agregar
      </button>

      {status === "loading" && <p>Cargando...</p>}

      {users.map(user => (
        <UserItem key={user.id} user={user} />
      ))}
    </div>
  );
}

export default UsersPage;