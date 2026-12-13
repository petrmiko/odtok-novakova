import {
	AreaChart,
	Area,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
	Label,
} from 'recharts'
import { useSyncExternalStore } from 'react'
import { getDateFormatters, getNumberFormatter } from '@/utils/formatters'

interface TimeSeriesData {
	timestamp: string
	value: number
}

interface TimeSeriesChartProps {
	data: TimeSeriesData[]
}

interface CustomTooltipProps {
	active?: boolean
	payload?: Array<{
		value: number | null
		payload: TimeSeriesData & { originalTimestamp: string }
	}>
	tooltipLabel: string
	dateFormatter: Intl.DateTimeFormat
	numberFormatter: Intl.NumberFormat
}

function CustomTooltip({
	active,
	payload,
	tooltipLabel,
	dateFormatter,
	numberFormatter,
}: CustomTooltipProps) {
	const first = payload?.[0]
	if (!active || !first || first.value === null) {
		return null
	}
	const date = new Date(first.payload.originalTimestamp)
	const formattedDate = dateFormatter.format(date)

	return (
		<div className="rounded-lg border border-border bg-card p-2 text-foreground shadow-lg">
			<p className="text-sm opacity-90">{formattedDate}</p>
			<p className="text-sm font-bold">
				{tooltipLabel}: {numberFormatter.format(first.value)} cm
			</p>
		</div>
	)
}

const subscribeToLocale = () => () => {}
const getServerLocale = () => 'en'

const getTranslations = (locale: string) => {
	return {
		label: locale.startsWith('cs') ? 'Hladina (cm)' : 'Height (cm)',
		tooltip: locale.startsWith('cs') ? 'Hladina' : 'Height',
	}
}

export default function TimeSeriesChart({ data }: TimeSeriesChartProps) {
	// navigator does not exist while the page is prerendered on the server:
	// React renders the server snapshot there and swaps in the browser locale
	// after hydration, so the markup matches and nothing throws
	const locale = useSyncExternalStore(
		subscribeToLocale,
		() => navigator.language.toLowerCase(),
		getServerLocale,
	)
	const translations = getTranslations(locale)
	const { xAxisFormatter, dateFormatter } = getDateFormatters()
	const numberFormatter = getNumberFormatter()

	const points = data.map((item) => ({
		timestamp: new Date(item.timestamp).getTime(),
		originalTimestamp: item.timestamp,
		value: item.value,
	}))
	const intervals = points
		.slice(1)
		.map((point, index) => point.timestamp - points[index].timestamp)
		.filter((interval) => interval > 0)
		.sort((a, b) => a - b)
	const medianInterval = intervals.length ? intervals[Math.floor(intervals.length / 2)] : 0
	const gapThreshold = Math.max(3 * medianInterval, 24 * 3600000)
	const formattedData = points.flatMap((point, index) => {
		const previous = index > 0 ? points[index - 1] : undefined
		if (!previous || !medianInterval || point.timestamp - previous.timestamp <= gapThreshold) {
			return [point]
		}
		const midpoint = Math.round((previous.timestamp + point.timestamp) / 2)
		return [
			{ timestamp: midpoint, originalTimestamp: new Date(midpoint).toISOString(), value: null },
			point,
		]
	})

	return (
		<div className="w-full">
			<div className="h-80 sm:h-100">
				<ResponsiveContainer width="100%" height="100%">
					<AreaChart data={formattedData} margin={{ left: 10, right: 10, top: 10, bottom: 10 }}>
						<defs>
							<linearGradient id="waterFill" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.4} />
								<stop offset="100%" stopColor="#0ea5e9" stopOpacity={0.02} />
							</linearGradient>
						</defs>
						<CartesianGrid vertical={false} stroke="currentColor" strokeOpacity={0.1} />
						<XAxis
							dataKey="timestamp"
							type="number"
							scale="time"
							domain={['dataMin', 'dataMax']}
							tickFormatter={(value: number) => xAxisFormatter.format(new Date(value))}
							angle={-45}
							textAnchor="end"
							height={70}
							interval="preserveStartEnd"
						/>
						<YAxis width={80} tickFormatter={(value) => `${numberFormatter.format(value)} cm`}>
							<Label value={translations.label} angle={-90} position="left" />
						</YAxis>
						<Tooltip
							content={
								<CustomTooltip
									tooltipLabel={translations.tooltip}
									dateFormatter={dateFormatter}
									numberFormatter={numberFormatter}
								/>
							}
						/>
						<Area
							type="monotone"
							dataKey="value"
							connectNulls={false}
							stroke="#0ea5e9"
							strokeWidth={2}
							fill="url(#waterFill)"
							dot={false}
							activeDot={{ r: 4 }}
						/>
					</AreaChart>
				</ResponsiveContainer>
			</div>
		</div>
	)
}
