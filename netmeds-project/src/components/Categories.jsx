import data from "../data/homeData.json";

export default function Categories() {
  return (
    <section className="category-section">
      <h2>Shop By Category</h2>

      <div className="category-slider">
        {data.categories.map((c,i)=>(
          <div key={i} className="cat-card">
            <img src={c.img}/>
            <p>{c.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
