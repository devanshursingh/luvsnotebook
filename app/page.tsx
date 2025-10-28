export default function Page() {
	return (
		<main style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(180deg, #ffffff 0%, #f4f7fb 100%)' }}>
			<section style={{ maxWidth: 720, padding: 24, textAlign: 'center' }}>
				<h1 style={{ fontSize: 48, margin: 0, color: '#0f172a' }}>Luv's Notebook</h1>
				<p style={{ fontSize: 18, lineHeight: 1.6, color: '#334155', marginTop: 12 }}>
					A gentle health-tech platform to organize care, track progress, and share the right
					information with the right people.
				</p>
				<div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24 }}>
					<a href="#waitlist" style={{ background: '#0ea5e9', color: '#fff', padding: '12px 16px', borderRadius: 8, textDecoration: 'none', fontWeight: 600 }}>
						Join the waitlist
					</a>
					<a href="mailto:founder@luvsnotebook.com" style={{ color: '#0ea5e9', padding: '12px 16px', borderRadius: 8, textDecoration: 'none', fontWeight: 600 }}>
						Contact us
					</a>
				</div>
				<p id="waitlist" style={{ marginTop: 40, color: '#475569' }}>
					Interested in partnering or piloting? Email <a href="mailto:founder@luvsnotebook.com">founder@luvsnotebook.com</a>.
				</p>
			</section>
		</main>
	);
	
}


