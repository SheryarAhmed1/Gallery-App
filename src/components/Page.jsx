import { Link, useNavigate } from 'react-router-dom';
import React from 'react'

const Page = () => {
    const navigate = useNavigate();
    return (
        <div>
            <main className="grid min-h-screen place-items-center bg-white px-6 py-24 sm:py-32 lg:px-8 dark:bg-gray-900">
                <div className="text-center">
                    {/* Error Code */}
                    <p className="text-base font-semibold text-indigo-600 dark:text-indigo-400">
                        404
                    </p>

                    {/* Main Heading */}
                    <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
                        Page not found
                    </h1>

                    {/* Supporting Description */}
                    <p className="mt-6 text-base leading-7 text-gray-600 dark:text-gray-400">
                        Sorry, we couldn’t find the page you’re looking for. It might have been moved or deleted.
                    </p>

                    {/* Action Buttons */}
                    <div className="mt-10 flex items-center justify-center gap-x-4">
                        <Link
                            to="/"
                            className="rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-colors"
                        >
                            Go back home
                        </Link>

                        <button
                            onClick={() => navigate(-1)}
                            className="rounded-md border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 transition-colors"
                        >
                            &larr; Previous page
                        </button>
                    </div>
                </div>
            </main>

        </div>
    )
}

export default Page
