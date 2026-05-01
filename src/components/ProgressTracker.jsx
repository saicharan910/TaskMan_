export default function Progresstracker({ tasks }) {
    // 1. Calculate progress based on the 'status' or 'completed' property
    // Adjust 't.status === "Completed"' if your state uses a different string
    const completed = tasks.filter(t => t.completed || t.status === 'Completed').length;
    const total = tasks.length;

    // Calculate width as a percentage
    const width = total === 0 ? 0 : (completed / total) * 100;

    return (
        <div className="task-card-wrapper" style={{ marginBottom: '20px' }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.85rem',
                fontWeight: '600',
                marginBottom: '10px',
                color: 'var(--text-main)' // Ensures visibility in Dark/Light mode
            }}>
                <span>Project Progress</span>
                <span style={{ color: 'var(--primary)' }}>{Math.round(width)}%</span>
            </div>

            <div className="progress-bar-container" style={{
                width: '100%',
                backgroundColor: '#e0e0df',
                borderRadius: '5px',
                height: '8px',
                overflow: 'hidden'
            }}>
                <div
                    className="progress-fill"
                    style={{
                        width: `${width}%`,
                        height: '100%',
                        backgroundColor: 'var(--primary, #4caf50)',
                        transition: 'width 0.4s ease-in-out', // This makes it "fill" smoothly
                        borderRadius: '5px'
                    }}
                ></div>
            </div>
        </div>
    );
}