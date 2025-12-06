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
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"

import { Plus, Search, Eye, Pencil } from "lucide-react"


export default function DealsPage() {
  const deals = [
    {
      name: "Website Redesign Project",
      company: "Acme Corp",
      stage: "Negotiation",
      amount: "$24,000",
      closeDate: "2025-02-14",
      owner: "John Doe",
    },
    {
      name: "Mobile App Development",
      company: "Globex Industries",
      stage: "Proposal",
      amount: "$38,500",
      closeDate: "2025-03-01",
      owner: "Maria Gomez",
    },
    {
      name: "Cloud Migration",
      company: "Innotech Labs",
      stage: "Qualified",
      amount: "$17,000",
      closeDate: "2025-02-28",
      owner: "Kevin Lee",
    },
    {
      name: "ERP Implementation",
      company: "Wayne Enterprises",
      stage: "Closed Won",
      amount: "$92,000",
      closeDate: "2025-01-30",
      owner: "Bruce Wayne",
    },
    {
      name: "Security System Upgrade",
      company: "Umbrella Corp",
      stage: "Prospecting",
      amount: "$14,500",
      closeDate: "2025-03-12",
      owner: "Alice Walker",
    },
  ]

  const stageColor = {
    "Prospecting": "bg-blue-500",
    "Qualified": "bg-indigo-500",
    "Proposal": "bg-yellow-500",
    "Negotiation": "bg-orange-500",
    "Closed Won": "bg-green-600",
    "Closed Lost": "bg-red-600",
  }

  return (
    <div className="flex flex-col gap-6 p-6">

      {/* ---------- HEADER ---------- */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Deals</h1>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Deal
        </Button>
      </div>

      {/* ---------- FILTER BAR ---------- */}
      <Card>
        <CardContent className="py-4 flex flex-col md:flex-row gap-4 md:items-center justify-between">

          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search deals..." className="pl-8" />
          </div>

          {/* Filters */}
          <div className="flex gap-3 flex-wrap">

            {/* Stage filter */}
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Stage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Prospecting">Prospecting</SelectItem>
                <SelectItem value="Qualified">Qualified</SelectItem>
                <SelectItem value="Proposal">Proposal</SelectItem>
                <SelectItem value="Negotiation">Negotiation</SelectItem>
                <SelectItem value="Closed Won">Closed Won</SelectItem>
                <SelectItem value="Closed Lost">Closed Lost</SelectItem>
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="amount-high">Amount: High → Low</SelectItem>
                <SelectItem value="amount-low">Amount: Low → High</SelectItem>
                <SelectItem value="date-soon">Close Date: Soonest</SelectItem>
                <SelectItem value="date-late">Close Date: Latest</SelectItem>
              </SelectContent>
            </Select>

          </div>

        </CardContent>
      </Card>

      {/* ---------- TABLE ---------- */}
      <Card>
        <CardHeader>
          <CardTitle>Deal List</CardTitle>
        </CardHeader>

        <CardContent className="overflow-x-auto">

          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b text-left text-sm text-muted-foreground">
                <th className="py-2">Deal</th>
                <th className="py-2">Company</th>
                <th className="py-2">Stage</th>
                <th className="py-2">Amount</th>
                <th className="py-2">Close Date</th>
                <th className="py-2">Owner</th>
                <th className="py-2"></th>
              </tr>
            </thead>

            <tbody>
              {deals.map((deal, i) => (
                <tr key={i} className="border-b last:border-none">

                  {/* Deal Name + Avatar */}
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>{deal.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{deal.name}</span>
                    </div>
                  </td>

                  <td className="py-3">{deal.company}</td>

                  {/* Stage badge */}
                  <td className="py-3">
                    <Badge className={`${stageColor[deal.stage]} text-white`}>
                      {deal.stage}
                    </Badge>
                  </td>

                  <td className="py-3 font-medium">{deal.amount}</td>
                  <td className="py-3">{deal.closeDate}</td>
                  <td className="py-3">{deal.owner}</td>

                  {/* Quick actions */}
                  <td className="py-3 flex justify-end gap-2">
                    <Button size="icon" variant="outline">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="outline">
                      <Pencil className="w-4 h-4" />
                    </Button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

        </CardContent>

      </Card>

    </div>
  )
}
