"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

import { Search, Plus } from "lucide-react"


export default function OpportunitiesPage() {
  const stages = [
    {
      name: "Prospecting",
      color: "border-blue-500",
      items: [
        { title: "Acme Corp Website Redesign", value: "$12,000", company: "Acme Corp" },
        { title: "Globex CRM Migration", value: "$7,800", company: "Globex Industries" },
      ],
    },
    {
      name: "Qualification",
      color: "border-purple-500",
      items: [
        { title: "Innotech Mobile App", value: "$18,500", company: "Innotech Labs" },
      ],
    },
    {
      name: "Proposal",
      color: "border-yellow-500",
      items: [
        { title: "Stark Suite Integration", value: "$24,000", company: "Stark Solutions" },
        { title: "Wayne ERP System", value: "$40,000", company: "Wayne Enterprises" },
      ],
    },
    {
      name: "Negotiation",
      color: "border-orange-500",
      items: [
        { title: "Umbrella Security Upgrade", value: "$15,000", company: "Umbrella Corp" },
      ],
    },
    {
      name: "Closed Won",
      color: "border-green-500",
      items: [
        { title: "Won: Hooli Cloud Migration", value: "$52,000", company: "Hooli" },
      ],
    },
    {
      name: "Closed Lost",
      color: "border-red-500",
      items: [
        { title: "Lost: Duff Ops Automation", value: "$9,500", company: "Duff Beer" },
      ],
    },
  ]

  return (
    <div className="flex flex-col gap-6 p-6">

      {/* ---------- HEADER ---------- */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Opportunities</h1>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Opportunity
        </Button>
      </div>

      {/* ---------- SEARCH / FILTER BAR ---------- */}
      <Card>
        <CardContent className="py-4 flex flex-col md:flex-row gap-4 md:items-center justify-between">

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search opportunities..." className="pl-8" />
          </div>

          {/* Place for filters */}
          <div className="text-muted-foreground text-sm">
            Filter options can be added here (Owner, Value Range, Source, etc.)
          </div>

        </CardContent>
      </Card>

      {/* ---------- PIPELINE KANBAN ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-4">

        {stages.map((stage) => (
          <div key={stage.name} className="flex flex-col">

            {/* Stage Header */}
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-semibold text-sm">{stage.name}</h2>
              <Badge variant="secondary">
                {stage.items.length}
              </Badge>
            </div>

            {/* Stage Column */}
            <div
              className={`flex flex-col gap-3 p-2 bg-muted/40 rounded-lg border ${stage.color}`}
            >
              {stage.items.map((op, idx) => (
                <Card key={idx} className="shadow-sm hover:shadow-md transition">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium leading-tight">
                      {op.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-1">
                    <p className="text-xs text-muted-foreground">
                      {op.company}
                    </p>
                    <p className="text-sm font-semibold">{op.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

          </div>
        ))}

      </div>

    </div>
  )
}
