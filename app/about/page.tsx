import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>About Us</h1>
      <p>
        We are a team of passionate developers dedicated to creating amazing web applications using Next.js. Our mission is to provide high-quality solutions that help businesses thrive in the digital world.
      </p>

      <div className="flex min-h-svh items-center justify-center">
        <Button>Click me</Button>
      </div>
    </div>
  )
}
