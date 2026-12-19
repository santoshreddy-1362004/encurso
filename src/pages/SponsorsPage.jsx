import './SponsorsPage.css'

const sponsors = [
	{
		name: 'JNTUK',
		fullName: 'Jawaharlal Nehru Technological University Kakinada',
		description: 'University Sponsor',
		logoImg: '/2.jpg.jpeg',
	},
	{
		name: 'Exar Global Solutions Pvt. Ltd.',
		description: 'Technology Sponsor',
		logoImg: '',
	},
]

export default function SponsorsPage() {
	return (
		<div className="sponsors-page">
			<div className="sponsors-header">
				<h1 className="page-title">
					All <span className="electric-text">Sponsors</span>
				</h1>
			</div>

			<div className="sponsors-grid">
				{sponsors.map((s, i) => (
					<div
						className="sponsor-card"
						key={i}
						style={{ animationDelay: `${i * 0.15}s` }}
					>
						<div className="sponsor-logo-container">
							{s.logoImg && (
								<img
									src={s.logoImg}
									alt={s.name}
									className="sponsor-logo-img"
								/>
							)}
						</div>
						{/* Removed sponsor role as requested */}
						<h3 className="sponsor-name">{s.name}</h3>
						{s.fullName && <div className="sponsor-fullname">{s.fullName}</div>}
						<p className="sponsor-desc">{s.description}</p>
					</div>
				))}
			</div>
		</div>
	)
}
