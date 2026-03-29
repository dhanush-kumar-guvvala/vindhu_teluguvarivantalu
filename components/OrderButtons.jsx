export default function OrderButtons({ zomatoOrderUrl, swiggyOrderUrl, className = "" }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <a
        href={zomatoOrderUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="rsvp-btn border-[#8b1538] bg-[#8b1538] text-[#faf8f3] hover:bg-[#6f102c]"
      >
        Order on Zomato
      </a>
      {/* Replace zomatoOrderUrl in /data/menu.json with your restaurant link */}
      <a
        href={swiggyOrderUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="rsvp-btn border-[#d4af37] bg-transparent text-[#2d2d2d] hover:bg-[#faf3d8]"
      >
        Order on Swiggy
      </a>
      {/* Replace swiggyOrderUrl in /data/menu.json with your restaurant link */}
    </div>
  );
}
