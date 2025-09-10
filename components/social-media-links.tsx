import { Button } from "@/components/ui/button"
import { Facebook, Instagram, MessageCircle } from "lucide-react"

interface SocialMediaLinksProps {
  variant?: "default" | "footer" | "header"
  size?: "sm" | "md" | "lg"
}

export default function SocialMediaLinks({ variant = "default", size = "md" }: SocialMediaLinksProps) {
  const socialLinks = [
    {
      name: "Facebook",
      icon: Facebook,
      url: "https://facebook.com/lalorsprecisionlandscaping",
      color: "hover:text-blue-600",
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://instagram.com/lalorsprecisionlandscaping",
      color: "hover:text-pink-600",
    },
    {
      name: "Google Reviews",
      icon: MessageCircle,
      url: "https://g.page/r/lalorsprecisionlandscaping/review",
      color: "hover:text-green-600",
    },
  ]

  const iconSize = size === "sm" ? "h-4 w-4" : size === "lg" ? "h-6 w-6" : "h-5 w-5"
  const buttonSize = size === "sm" ? "sm" : size === "lg" ? "lg" : "default"

  if (variant === "footer") {
    return (
      <div className="flex space-x-3">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-muted-foreground transition-colors ${social.color}`}
            aria-label={`Follow us on ${social.name}`}
          >
            <social.icon className={iconSize} />
          </a>
        ))}
      </div>
    )
  }

  if (variant === "header") {
    return (
      <div className="hidden lg:flex items-center space-x-2">
        {socialLinks.map((social) => (
          <Button
            key={social.name}
            variant="ghost"
            size="sm"
            asChild
            className="text-primary-foreground hover:text-secondary hover:bg-primary-foreground/10"
          >
            <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={`Follow us on ${social.name}`}>
              <social.icon className="h-4 w-4" />
            </a>
          </Button>
        ))}
      </div>
    )
  }

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {socialLinks.map((social) => (
        <Button
          key={social.name}
          variant="outline"
          size={buttonSize}
          asChild
          className="flex items-center gap-2 bg-transparent"
        >
          <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={`Follow us on ${social.name}`}>
            <social.icon className={iconSize} />
            <span className="hidden sm:inline">Follow on {social.name}</span>
            <span className="sm:hidden">{social.name}</span>
          </a>
        </Button>
      ))}
    </div>
  )
}

export { SocialMediaLinks }
