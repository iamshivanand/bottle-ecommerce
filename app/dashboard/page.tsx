export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">My Dashboard</h1>
        <p className="text-gray-400">Manage your designs and orders</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Saved Designs */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Saved Designs</h2>
          <div className="text-center text-gray-400 py-8">
            <div className="text-4xl mb-2">🎨</div>
            <p>No saved designs yet</p>
          </div>
        </div>

        {/* Order History */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Order History</h2>
          <div className="text-center text-gray-400 py-8">
            <div className="text-4xl mb-2">📦</div>
            <p>No orders yet</p>
          </div>
        </div>
      </div>

      {/* Profile Section */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4">Profile</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Email</label>
            <input 
              type="email" 
              className="w-full px-4 py-2 bg-gray-800 rounded border border-gray-700 focus:border-cyan-500 outline-none"
              placeholder="user@example.com"
            />
          </div>
          <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:scale-105 transition-transform">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
