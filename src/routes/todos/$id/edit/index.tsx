import { createFileRoute, Link, notFound, useLoaderData } from '@tanstack/react-router'
import { ArrowLeftIcon } from 'lucide-react'
import { createServerFn } from '@tanstack/react-start'
import { eq } from 'drizzle-orm'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { TodoForm } from '@/components/todo-form'
import { db } from '@/db'
import { todos } from '@/db/schema'

const loaderFn = createServerFn({ method: 'GET' })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const todo = await db.query.todos.findFirst({
      where: eq(todos.id, data.id),
    })

    if (todo == null) throw notFound()

    return todo
  })

export const Route = createFileRoute('/todos/$id/edit/')({
  component: RouteComponent,
  loader: ({ params }) => {
    return loaderFn({ data: params })
  },
})

function RouteComponent() {
  const todo = Route.useLoaderData()
  return (
    <div className="container space-y-2">
      <Button
        size="sm"
        variant="ghost"
        asChild
        className="text-muted-foreground"
      >
        <Link to="/">
          <ArrowLeftIcon /> Todo List
        </Link>
      </Button>
      <Card>
        <CardHeader>
          <CardTitle>Edit Todo</CardTitle>
          <CardDescription>
            Create a new task to add your todo list
          </CardDescription>
        </CardHeader>
        <CardContent>
          <TodoForm todo={todo} />
        </CardContent>
      </Card>
    </div>
  )
}
