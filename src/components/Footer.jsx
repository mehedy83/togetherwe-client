import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10 mt-16">
      <aside>
        <p className="text-2xl font-black">
          Together<span className="text-success">We</span>
        </p>
        <p>
          Community service events for Dhaka and beyond.
          <br />
          Small acts, stronger neighbourhoods.
        </p>
      </aside>
      <nav>
        <h6 className="footer-title">Explore</h6>
        <Link className="link link-hover" href="/upcoming-events">Upcoming Events</Link>
        <Link className="link link-hover" href="/create-event">Create Event</Link>
        <Link className="link link-hover" href="/joined-events">Joined Events</Link>
        <Link className="link link-hover" href="/manage-events">Manage Events</Link>
      </nav>
      <nav>
        <h6 className="footer-title">Follow</h6>
        <a className="link link-hover" href="https://x.com" target="_blank" rel="noreferrer">X</a>
        <a className="link link-hover" href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
        <a className="link link-hover" href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
      </nav>
    </footer>
  );
}
