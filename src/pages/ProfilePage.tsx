import { UserForm } from '../components';
import { useUsername } from '../context/UsernameContext';

export default function ProfilePage() {
  const { setUsername } = useUsername();

  return (
    <div>
      <h1>Profile</h1>
      <UserForm onUsernameChange={setUsername} />
    </div>
  );
}