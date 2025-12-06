"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"


import {
  TrendingUp,
  UserPlus,
  Briefcase,
  DollarSign,
  Plus,
} from "lucide-react"


export default function OverviewPage() {
  return (
    <div className="flex flex-col gap-6 p-6">

      {/* ------------------ HEADER ------------------ */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Overview</h1>
          <p className="text-sm text-muted-foreground">
            Quick insights about your CRM activity
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Record
        </Button>
      </div>

      {/* ------------------ KPI CARDS ------------------ */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">New Leads</CardTitle>
            <UserPlus className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">138</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Opportunities</CardTitle>
            <Briefcase className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs text-muted-foreground">Active pipelines</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <DollarSign className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$324,800</div>
            <p className="text-xs text-muted-foreground">Closing this quarter</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Growth</CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+16%</div>
            <p className="text-xs text-muted-foreground">vs last period</p>
          </CardContent>
        </Card>

      </div>

      {/* ------------------ GRID SECTION ------------------ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* --------- SALES PIPELINE / CHART PLACEHOLDER --------- */}
        <Card className="lg:col-span-2 h-[340px]">
          <CardHeader>
            <CardTitle>Sales Pipeline</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center text-muted-foreground h-full">
            <div className="border rounded-md w-full h-full flex items-center justify-center">
              {/* Chart placeholder */}
              Chart Goes Here (Chart.js or Recharts)
            </div>
          </CardContent>
        </Card>

        {/* --------- QUICK ACTIONS --------- */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Button variant="outline" className="justify-start">
              Add New Lead
            </Button>
            <Button variant="outline" className="justify-start">
              Create Deal
            </Button>
            <Button variant="outline" className="justify-start">
              Log Call
            </Button>
            <Button variant="outline" className="justify-start">
              Schedule Meeting
            </Button>
          </CardContent>
        </Card>

      </div>

      {/* ------------------ LATEST ACTIVITY ------------------ */}
      <Card>
        <CardHeader>
          <CardTitle>Latest Activity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">

          {[
            { user: "Alex Johnson", action: "Created a new opportunity", time: "2h ago" },
            { user: "Maria Woods", action: "Updated lead status", time: "6h ago" },
            { user: "David Lee", action: "Added new contact", time: "1 day ago" },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback>{item.user.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-medium">{item.user}</p>
                <p className="text-sm text-muted-foreground">{item.action}</p>
              </div>
              <span className="text-xs text-muted-foreground">{item.time}</span>
            </div>
          ))}

        </CardContent>
      </Card>

    </div>
  )
}
