"use client"

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { Plus, Search, Eye, Pencil } from "lucide-react"


export default function AccountsPage() {
  const accounts = [
    {
      name: "Acme Corp",
      industry: "Software",
      revenue: "$4.2M",
      size: "120 employees",
      owner: "John Doe",
    },
    {
      name: "Globex Industries",
      industry: "Manufacturing",
      revenue: "$12.8M",
      size: "420 employees",
      owner: "Maria Gomez",
    },
    {
      name: "Innotech Labs",
      industry: "Biotech",
      revenue: "$7.9M",
      size: "210 employees",
      owner: "Kevin Lee",
    },
    {
      name: "Wayne Enterprises",
      industry: "Enterprise",
      revenue: "$54M",
      size: "900 employees",
      owner: "Bruce Wayne",
    },
  ]

  const industryColor = {
    Software: "bg-blue-500",
    Manufacturing: "bg-orange-500",
    Biotech: "bg-green-600",
    Enterprise: "bg-purple-600",
  }

  return (
    <div className="flex flex-col gap-6 p-6">

      {/* ---------- HEADER ---------- */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Accounts</h1>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Account
        </Button>
      </div>

      {/* ---------- FILTERS ---------- */}
      <Card>
        <CardContent className="py-4 flex flex-col md:flex-row gap-4 md:items-center justify-between">

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search accounts..." className="pl-8" />
          </div>

          <div className="flex gap-3 flex-wrap">

            {/* Industry filter */}
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Industry" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="software">Software</SelectItem>
                <SelectItem value="manufacturing">Manufacturing</SelectItem>
                <SelectItem value="biotech">Biotech</SelectItem>
                <SelectItem value="enterprise">Enterprise</SelectItem>
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name-asc">Name: A → Z</SelectItem>
                <SelectItem value="name-desc">Name: Z → A</SelectItem>
                <SelectItem value="revenue-high">Revenue: High → Low</SelectItem>
                <SelectItem value="revenue-low">Revenue: Low → High</SelectItem>
              </SelectContent>
            </Select>

          </div>
        </CardContent>
      </Card>

      {/* ---------- TABLE ---------- */}
      <Card>
        <CardHeader>
          <CardTitle>Account List</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">

          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b text-left text-sm text-muted-foreground">
                <th className="py-2">Company</th>
                <th className="py-2">Industry</th>
                <th className="py-2">Revenue</th>
                <th className="py-2">Size</th>
                <th className="py-2">Owner</th>
                <th className="py-2"></th>
              </tr>
            </thead>

            <tbody>
              {accounts.map((acc, idx) => (
                <tr key={idx} className="border-b last:border-none">

                  {/* Company + Avatar */}
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>{acc.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{acc.name}</span>
                    </div>
                  </td>

                  {/* Industry tag */}
                  <td className="py-3">
                    <Badge className={`${industryColor[acc.industry]} text-white`}>
                      {acc.industry}
                    </Badge>
                  </td>

                  <td className="py-3 font-medium">{acc.revenue}</td>
                  <td className="py-3">{acc.size}</td>
                  <td className="py-3">{acc.owner}</td>

                  {/* Quick actions */}
                  <td className="py-3 flex justify-end gap-2">
                    <Button variant="outline" size="icon">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon">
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
