export default function Products() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Products</h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Manage your asset products and inventory
                </p>
            </div>

            {/* Add product management interface here */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8 text-center">
                <p className="text-gray-600 dark:text-gray-400">
                    Product management interface will be implemented here
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    This would include tables, forms, filters, and product actions
                </p>
            </div>
        </div>
    )
}