export const metadata = {
	title: "Luv's Notebook — Health Tech",
	description: 'Helping people manage care with clarity and compassion.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body style={{ margin: 0, fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif' }}>
				{children}
			</body>
		</html>
	);
}


