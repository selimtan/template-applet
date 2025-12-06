"use client"

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"

import { Plus, Phone, Mail, Search } from "lucide-react"


export default function ContactsPage() {
  const contacts = [
    {
      name: "John Doe",
      company: "Acme Corp",
      email: "john@acme.com",
      phone: "+1 555 232 1198",
      tag: "Lead",
    },
    {
      name: "Maria Gomez",
      company: "Globex Industries",
      email: "maria@globex.io",
      phone: "+1 555 103 9921",
      tag: "Customer",
    },
    {
      name: "Kevin Lee",
      company: "Innotech Labs",
      email: "kevin@innotech.com",
      phone: "+1 555 887 4520",
      tag: "Prospect",
    },
    {
      name: "Tony Stark",
      company: "Stark Solutions",
      email: "tony@stark.com",
      phone: "+1 555 554 1000",
      tag: "VIP",
    },
  ]

  const tagColor = {
    Lead: "bg-blue-500",
    Customer: "bg-green-500",
    Prospect: "bg-yellow-500",
    VIP: "bg-purple-600",
  }

  return (
    <div className="flex flex-col gap-6 p-6">

      {/* ----- HEADER ----- */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Contacts</h1>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Contact
        </Button>
      </div>

      {/* ----- FILTER BAR ----- */}
      <Card>
        <CardContent className="py-4 flex flex-col md:flex-row gap-4 md:items-center justify-between">

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search contacts..." className="pl-8" />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3 flex-wrap">

            <Select>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Tag" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Lead">Lead</SelectItem>
                <SelectItem value="Customer">Customer</SelectItem>
                <SelectItem value="Prospect">Prospect</SelectItem>
                <SelectItem value="VIP">VIP</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="a-z">Name: A → Z</SelectItem>
                <SelectItem value="z-a">Name: Z → A</SelectItem>
              </SelectContent>
            </Select>

          </div>
        </CardContent>
      </Card>

      {/* ----- CONTACTS TABLE ----- */}
      <Card>
        <CardHeader>
          <CardTitle>Contact List</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">

          <table className="w-full border-collapse">
            <thead>
              <tr className="text-left text-sm text-muted-foreground border-b">
                <th className="py-2">Person</th>
                <th className="py-2">Company</th>
                <th className="py-2">Email</th>
                <th className="py-2">Phone</th>
                <th className="py-2">Tag</th>
                <th className="py-2"></th>
              </tr>
            </thead>

            <tbody>
              {contacts.map((c, i) => (
                <tr key={i} className="border-b last:border-none">

                  {/* Avatar + Name */}
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{c.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{c.name}</span>
                    </div>
                  </td>

                  <td className="py-3">{c.company}</td>
                  <td className="py-3 text-muted-foreground">{c.email}</td>
                  <td className="py-3">{c.phone}</td>

                  {/* Tag Badge */}
                  <td className="py-3">
                    <Badge className={`${tagColor[c.tag]} text-white`}>
                      {c.tag}
                    </Badge>
                  </td>

                  {/* Quick Actions */}
                  <td className="py-3 flex gap-2 justify-end">
                    <Button size="icon" variant="outline">
                      <Phone className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="outline">
                      <Mail className="w-4 h-4" />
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
