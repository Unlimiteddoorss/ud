import { Card, CardContent } from '@/components/ui/card'
import { LucideIcon } from 'lucide-react'

interface Stat {
  title: string
  value: string
  description: string
  icon: LucideIcon
  color: string
}

interface DashboardStatsProps {
  stats: Stat[]
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-800`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <span className="text-3xl font-bold">{stat.value}</span>
              </div>
              <h3 className="font-medium text-sm text-muted-foreground mb-1">
                {stat.title}
              </h3>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}