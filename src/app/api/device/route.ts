import { NextResponse } from 'next/server'

export async function GET() {
	const url = new URL('https://dobrany.chytrejsimesto.cz/api/device/list')
	url.searchParams.append('devIDList', 'SCC.IOT.CZ00256552OWN-6D6F555331FFFF58')

	try {
		const response = await fetch(url.toString(), {
			headers: { Authorization: 'dobrany.chytrejsimesto.cz' },
		})
		const body = await response.json().catch(() => null)
		const device = body?.data?.[0]

		if (!response.ok || !device) {
			return NextResponse.json(
				{ err_msg: body?.err_msg ?? `HTTP error! status: ${response.status}` },
				{ status: response.ok ? 502 : response.status },
			)
		}

		return NextResponse.json({ batteryLow: device.status?.status === 'BATTERY_LOW' })
	} catch (error) {
		return NextResponse.json(
			{ err_msg: error instanceof Error ? error.message : 'Unknown error occurred' },
			{ status: 500 },
		)
	}
}
