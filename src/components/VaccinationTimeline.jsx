import './VaccinationTimeline.css';

function VaccinationTimeline({ vaccinations = [] }) {
  const sortedVaccinations = [...vaccinations].sort((a, b) => {
    if (a.status === 'Completed' && b.status === 'Upcoming') return -1;
    if (a.status === 'Upcoming' && b.status === 'Completed') return 1;
    return 0;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'green';
      case 'Upcoming':
        return 'orange';
      default:
        return 'gray';
    }
  };

  return (
    <div className="vaccination-timeline">
      {sortedVaccinations.length === 0 ? (
        <p className="empty-timeline">No vaccination records found.</p>
      ) : (
        <div className="timeline-container">
          {sortedVaccinations.map((vaccination, index) => (
            <div key={vaccination.id} className="timeline-item">
              <div className="timeline-marker">
                <div className={`marker-dot ${getStatusColor(vaccination.status)}`}>
                  {vaccination.status === 'Completed' && '✓'}
                </div>
                {index < sortedVaccinations.length - 1 && (
                  <div className={`timeline-line ${getStatusColor(vaccination.status)}`} />
                )}
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h4 className="vaccine-name">{vaccination.name}</h4>
                  <span className={`status-badge ${vaccination.status.toLowerCase()}`}>
                    {vaccination.status}
                  </span>
                </div>
                <p className="vaccine-description">{vaccination.description}</p>
                <div className="timeline-details">
                  {vaccination.dateGiven && (
                    <div className="detail-row">
                      <span className="detail-label">Date Given:</span>
                      <span className="detail-value">{vaccination.dateGiven}</span>
                    </div>
                  )}
                  <div className="detail-row">
                    <span className="detail-label">Dose:</span>
                    <span className="detail-value">{vaccination.dose}</span>
                  </div>
                  {vaccination.nextDueDate && vaccination.nextDueDate !== 'Complete' && (
                    <div className="detail-row">
                      <span className="detail-label">Next Due:</span>
                      <span className="detail-value">{vaccination.nextDueDate}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default VaccinationTimeline;

