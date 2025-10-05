import useAuthStore from '../../store/authStore';

const Dashboard = () => {
  const { user } = useAuthStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="section-title">Welcome, {user?.name}!</h1>
      <p className="section-subtitle">Your Student Dashboard</p>
      {/* Add dashboard content here */}
    </div>
  );
};

export default Dashboard;
