import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <div className="space-y-4 p-10">
      <h1 className="text-2xl font-bold">
        Welcome, {user.firstName} {user.lastName}
      </h1>
      <p>Role: {user.role}</p>
      <Button onClick={logout}>Log out</Button>
    </div>
  );
}