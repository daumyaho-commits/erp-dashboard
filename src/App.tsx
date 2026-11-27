import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts"
import {
  BoxesIcon,
  CircleDollarSignIcon,
  ClipboardListIcon,
  LayoutDashboardIcon,
  PackageIcon,
  ShoppingCartIcon,
  TruckIcon,
  UsersIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const menu = [
  { label: "대시보드", icon: LayoutDashboardIcon, active: true },
  { label: "주문 관리", icon: ShoppingCartIcon },
  { label: "재고 관리", icon: BoxesIcon },
  { label: "구매·발주", icon: ClipboardListIcon },
  { label: "배송", icon: TruckIcon },
  { label: "거래처", icon: UsersIcon },
]

const kpis = [
  { title: "이번 달 매출", value: "₩ 482,300,000", note: "전월 대비 +8.2%", icon: CircleDollarSignIcon },
  { title: "신규 주문", value: "1,284건", note: "전월 대비 +5.4%", icon: ShoppingCartIcon },
  { title: "재고 부족 품목", value: "17개", note: "발주 필요 6개", icon: PackageIcon },
  { title: "배송 중", value: "96건", note: "지연 3건", icon: TruckIcon },
]

const revenue = [
  { month: "6월", sales: 352, purchase: 241 },
  { month: "7월", sales: 389, purchase: 262 },
  { month: "8월", sales: 401, purchase: 275 },
  { month: "9월", sales: 428, purchase: 290 },
  { month: "10월", sales: 446, purchase: 301 },
  { month: "11월", sales: 482, purchase: 318 },
]

const weekly = [
  { day: "월", orders: 182 },
  { day: "화", orders: 214 },
  { day: "수", orders: 198 },
  { day: "목", orders: 236 },
  { day: "금", orders: 251 },
  { day: "토", orders: 103 },
  { day: "일", orders: 100 },
]

const revenueConfig = {
  sales: { label: "매출", color: "var(--chart-1)" },
  purchase: { label: "매입", color: "var(--chart-2)" },
} satisfies ChartConfig

const weeklyConfig = {
  orders: { label: "주문", color: "var(--chart-1)" },
} satisfies ChartConfig

const orders = [
  { no: "SO-20261127-014", customer: "한빛상사", amount: "₩ 12,400,000", status: "배송중" },
  { no: "SO-20261127-013", customer: "미래전자", amount: "₩ 8,950,000", status: "결제대기" },
  { no: "SO-20261127-012", customer: "대성물산", amount: "₩ 23,100,000", status: "출고준비" },
  { no: "SO-20261126-031", customer: "새봄유통", amount: "₩ 4,320,000", status: "완료" },
  { no: "SO-20261126-029", customer: "정우산업", amount: "₩ 15,780,000", status: "배송중" },
]

const statusVariant: Record<string, "default" | "secondary" | "outline"> = {
  배송중: "default",
  출고준비: "secondary",
  결제대기: "outline",
  완료: "secondary",
}

const stock = [
  { name: "A4 복사용지", pct: 12 },
  { name: "토너 카트리지", pct: 24 },
  { name: "포장 박스 (중)", pct: 38 },
  { name: "라벨 스티커", pct: 61 },
]

export function App() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 px-2 py-1.5">
            <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <BoxesIcon className="size-4" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-medium">미니 ERP</span>
              <span className="text-xs text-muted-foreground">목업 데모</span>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>업무</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {menu.map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton isActive={item.active}>
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center gap-2 px-2 py-1.5">
            <Avatar>
              <AvatarFallback>김</AvatarFallback>
            </Avatar>
            <div className="flex flex-col leading-tight">
              <span className="text-sm">김관리</span>
              <span className="text-xs text-muted-foreground">운영팀</span>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <header className="flex h-14 items-center gap-2 px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-4" />
          <h1 className="text-sm font-medium">대시보드</h1>
          <span className="ml-auto text-xs text-muted-foreground">
            샘플 데이터 · 실제 데이터가 아닙니다
          </span>
        </header>

        <main className="flex flex-col gap-4 p-4">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {kpis.map((k) => (
              <Card key={k.title}>
                <CardHeader>
                  <CardDescription className="flex items-center justify-between">
                    {k.title}
                    <k.icon className="size-4" />
                  </CardDescription>
                  <CardTitle className="text-2xl">{k.value}</CardTitle>
                </CardHeader>
                <CardContent>
                  <span className="text-xs text-muted-foreground">{k.note}</span>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>월별 매출 · 매입</CardTitle>
                <CardDescription>단위: 백만 원</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={revenueConfig} className="h-64 w-full">
                  <LineChart data={revenue}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} width={40} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line dataKey="sales" stroke="var(--color-sales)" strokeWidth={2} dot={false} />
                    <Line dataKey="purchase" stroke="var(--color-purchase)" strokeWidth={2} dot={false} />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>요일별 주문</CardTitle>
                <CardDescription>최근 7일</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={weeklyConfig} className="h-64 w-full">
                  <BarChart data={weekly}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="day" tickLine={false} axisLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="orders" fill="var(--color-orders)" radius={4} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>최근 주문</CardTitle>
                <CardDescription>가장 최근 접수된 5건</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>주문번호</TableHead>
                      <TableHead>거래처</TableHead>
                      <TableHead className="text-right">금액</TableHead>
                      <TableHead>상태</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.map((o) => (
                      <TableRow key={o.no}>
                        <TableCell className="font-mono text-xs">{o.no}</TableCell>
                        <TableCell>{o.customer}</TableCell>
                        <TableCell className="text-right">{o.amount}</TableCell>
                        <TableCell>
                          <Badge variant={statusVariant[o.status]}>{o.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>재고 부족 알림</CardTitle>
                <CardDescription>적정 재고 대비 잔량</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                {stock.map((s) => (
                  <div key={s.name} className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-sm">
                      <span>{s.name}</span>
                      <span className="text-muted-foreground">{s.pct}%</span>
                    </div>
                    <Progress value={s.pct} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default App
