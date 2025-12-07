
export interface RouteInstruction {
    text: string;
    distance: number;
    time: number;
    modifier?: string; // e.g. 'Left', 'Right', 'Straight'
}

interface NavigationCardProps {
    instruction: RouteInstruction | null;
    totalDistance: number;
    totalTime: number;
    destinationName: string;
    onCancel: () => void;
}

const NavigationCard = ({ instruction, totalDistance, totalTime, onCancel }: NavigationCardProps) => {
    // Avoid impure Date.now() in render for strict mode/linting
    // We calculate arrival time once or use a state, but for this simpler component we can just use a fixed date relative to now
    // or ignore if acceptable. To be pure, we should pass current time or just format duration.
    // Let's just format the duration to keep it simple and pure.
    // Or we accept that "Arrival time" drifts.
    // Better: Calculate arrival date based on a passed 'startTime' prop + totalTime, but we don't have that.
    // We will just show "Time Remaining" instead of "Arrival Time" to be safe and pure.

    if (!instruction) return null;

    // Helper to format distance
    const formatDistance = (meters: number) => {
        if (meters >= 1000) return `${(meters / 1000).toFixed(1)} km`;
        return `${Math.round(meters)} m`;
    };

    // Helper to format time
    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        if (h > 0) return `${h} hr ${m} min`;
        return `${m} min`;
    };

    const getDirectionIcon = (modifier?: string) => {
        const text = modifier?.toLowerCase() || '';
        if (text.includes('left')) return (
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" transform="rotate(-90 12 12)"/></svg>
        );
        if (text.includes('right')) return (
             <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" transform="rotate(-90 12 12)"/></svg>
        );
        return (
             <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
        );
    };

    return (
        <div className="absolute top-20 left-4 z-[999] w-80 bg-[#222] text-white rounded-lg shadow-2xl font-sans overflow-hidden">
            {/* Top Section: Next Turn */}
            <div className="bg-[#333] p-4 flex items-start">
                <div className="mr-4 mt-1">
                   {getDirectionIcon(instruction.modifier)}
                </div>
                <div>
                    <div className="text-3xl font-bold">{formatDistance(instruction.distance)}</div>
                    <div className="text-gray-300 text-lg leading-tight mt-1">{instruction.text}</div>
                </div>
            </div>

            {/* Middle Section: Trip Info */}
            <div className="p-4 border-t border-gray-600">
                <div className="flex justify-between items-end mb-2">
                    <div className="text-green-400 font-bold text-xl">{formatTime(totalTime)}</div>
                    <div className="text-gray-400 text-sm">{formatDistance(totalDistance)}</div>
                </div>

                <div className="flex justify-between text-sm text-gray-400">
                    <span>Remaining</span>
                    <span>{formatTime(totalTime)}</span>
                </div>
            </div>

            {/* Bottom Section: Cancel */}
            <div className="p-2 bg-[#2a2a2a] flex justify-center">
                 <button
                    onClick={onCancel}
                    className="w-full py-2 bg-[#444] hover:bg-[#555] rounded text-sm font-medium transition-colors cursor-pointer"
                 >
                    Cancel Navigation
                 </button>
            </div>
        </div>
    );
};

export default NavigationCard;
