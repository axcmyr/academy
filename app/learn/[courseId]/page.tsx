export default async function CoursePlayerPage({ params }: { params: Promise<{ courseId: string }> }) {
    const { courseId } = await params;

    return (
        <div className="h-[calc(100vh-80px)] bg-black text-white flex">
            {/* Sidebar */}
            <div className="w-80 bg-[#111] border-r border-[#333] flex flex-col">
                <div className="p-4 border-b border-[#333]">
                    <h2 className="font-bold text-gold">Course Content</h2>
                </div>
                <div className="flex-grow overflow-y-auto">
                    <ul className="text-sm">
                        <li className="p-4 hover:bg-[#222] cursor-pointer bg-[#222] border-l-4 border-maroon">1. Introduction</li>
                        <li className="p-4 hover:bg-[#222] cursor-pointer text-gray-400">2. Epistemology in Islam</li>
                        <li className="p-4 hover:bg-[#222] cursor-pointer text-gray-400">3. The Sources of Knowledge</li>
                        <li className="p-4 hover:bg-[#222] cursor-pointer text-gray-400">4. Reason and Revelation</li>
                    </ul>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-grow flex flex-col">
                <div className="flex-grow bg-black flex items-center justify-center relative">
                    {/* Video Placeholder */}
                    <div className="text-center">
                        <p className="text-2xl mb-4">Video Player: {courseId}</p>
                        <button className="bg-maroon px-6 py-2 rounded">Play Video</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
