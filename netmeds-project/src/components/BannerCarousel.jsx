import data from "../data/homeData.json";

export default function BannerCarousel() {
  return (
    <div className="banner-section">
      {data.banners.map((b, i) => (
        <img key={i} src={b.img} className="banner-img" />
      ))}
    </div>
  );
}
