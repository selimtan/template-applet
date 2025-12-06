"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { Plus, Search, Filter } from "lucide-react"


export default function LeadsPage() {
  const leads = [
    {
      name: "Acme Corp",
      contact: "John Doe",
      email: "john@acme.com",
      status: "New",
      score: "76",
      created: "2025-02-11",
    },
    {
      name: "Globex Industries",
      contact: "Maria Gomez",
      email: "maria@globex.io",
      status: "Qualified",
      score: "89",
      created: "2025-02-10",
    },
    {
      name: "Stark Solutions",
      contact: "Tony Stark",
      email: "tony@stark.com",
      status: "Contacted",
      score: "65",
      created: "2025-02-08",
    },
    {
      name: "Innotech Labs",
      contact: "Kevin Lee",
      email: "kevin@innotech.co",
      status: "Lost",
      score: "42",
      created: "2025-02-07",
    },
  ]

  const statusColor = {
    New: "bg-blue-500",
    Qualified: "bg-green-500",
    Contacted: "bg-yellow-500",
    Lost: "bg-red-500",
  }

  return (
    <div className="flex flex-col gap-6 p-6">

      {/* ---------- HEADER ----------- */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Leads</h1>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Lead
        </Button>
      </div>

      {/* ---------- FILTER BAR ---------- */}
      <Card>
        <CardContent className="py-4 flex flex-col md:flex-row gap-4 md:items-center justify-between">

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search leads..." className="pl-8" />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">

            <Select>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="contacted">Contacted</SelectItem>
                <SelectItem value="qualified">Qualified</SelectItem>
                <SelectItem value="lost">Lost</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="score-high">Score: High → Low</SelectItem>
                <SelectItem value="score-low">Score: Low → High</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              More Filters
            </Button>

          </div>
        </CardContent>
      </Card>

      {/* ---------- LEADS TABLE ---------- */}
      <Card>
        <CardHeader>
          <CardTitle>Lead List</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">

          <table className="w-full border-collapse">
            <thead>
              <tr className="text-left text-sm text-muted-foreground border-b">
                <th className="py-2">Company</th>
                <th className="py-2">Contact</th>
                <th className="py-2">Email</th>
                <th className="py-2">Status</th>
                <th className="py-2">Score</th>
                <th className="py-2">Created</th>
              </tr>
            </thead>

            <tbody>
              {leads.map((lead, index) => (
                <tr key={index} className="border-b last:border-none">
                  <td className="py-3 font-medium">{lead.name}</td>
                  <td className="py-3">{lead.contact}</td>
                  <td className="py-3 text-muted-foreground">{lead.email}</td>
                  <td className="py-3">
                    <Badge
                      className={`${statusColor[lead.status]} text-white`}
                    >
                      {lead.status}
                    </Badge>
                  </td>
                  <td className="py-3">{lead.score}</td>
                  <td className="py-3 text-muted-foreground">{lead.created}</td>
                </tr>
              ))}
            </tbody>
          </table>

        </CardContent>
      </Card>

    </div>
  )
}
