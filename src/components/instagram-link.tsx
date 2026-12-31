import { Instagram } from 'lucide-react';

export function InstagramLink() {
  return (
    <a
      className="instagram-link"
      href="https://www.instagram.com/grihshobha_/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Follow @grihshobha_ on Instagram"
    >
      <Instagram size={21} aria-hidden="true" />
      <span>@grihshobha_</span>
    </a>
  );
}
