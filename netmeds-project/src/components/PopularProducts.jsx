import data from "../data/homeData.json";

export default function PopularProducts() {
  return (
    <section>
      <h2>For your Body Parts <span className="view-all">View All</span></h2>

      <div className="grid-list">
        {data.bodyParts.map((item,i)=>(
          <div key={i} className="grid-card">
            <img src={item.img}/>
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
