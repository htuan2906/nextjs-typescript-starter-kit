import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl">
            Next.js <span className="text-primary">TypeScript</span> Starter Kit
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">
            Production-ready boilerplate with authentication, database, testing, and CI/CD configured.
            Ship faster with best practices built-in.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/auth/signup">Get Started Free</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#features">View Features</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to <span className="text-primary">start building</span>
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Batteries-included starter kit with modern tooling and best practices.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Next.js 15 + App Router</CardTitle>
                <CardDescription>Latest React 19 with Server Components and Turbopack</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Built on the latest Next.js with App Router, Server Components, and Turbopack for fast builds.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>TypeScript + Strict Mode</CardTitle>
                <CardDescription>End-to-end type safety with strict configuration</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Full TypeScript setup with strict mode, path aliases, and optimized tsconfig for Next.js.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tailwind CSS + Radix UI</CardTitle>
                <CardDescription>Accessible, unstyled components with design system</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Pre-configured Radix UI primitives with Tailwind CSS and class-variance-authority for variants.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Authentication (NextAuth v5)</CardTitle>
                <CardDescription>Credentials, OAuth, and magic links with Prisma adapter</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Complete auth setup with email/password, GitHub OAuth, JWT sessions, and protected routes.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Database (Prisma + SQLite)</CardTitle>
                <CardDescription>Type-safe database with migrations and seeding</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Prisma ORM with SQLite for dev, easily swap to PostgreSQL. Includes User, Post, and Auth models.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Testing Suite</CardTitle>
                <CardDescription>Vitest + React Testing Library + Playwright E2E</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Unit, integration, and E2E tests configured with coverage reporting and CI integration.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Code Quality</CardTitle>
                <CardDescription>ESLint 9, Prettier, Husky, and lint-staged</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Modern flat config ESLint, Prettier with Tailwind plugin, pre-commit hooks, and type-checking.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>CI/CD Pipeline</CardTitle>
                <CardDescription>GitHub Actions with type-check, lint, test, and build</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Complete CI pipeline that runs on every PR. Ready for Vercel, Docker, or any platform.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Developer Experience</CardTitle>
                <CardDescription>Path aliases, absolute imports, and helpful scripts</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  @/* aliases, superjson for data transfer, zustand for state, tanstack-query for server state.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to <span className="text-primary">ship faster</span>?
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">
            Clone the repo, run install, and start building your next idea in minutes.
          </p>
          <Button size="lg" asChild>
            <Link href="/auth/signup">Create Your Project</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}