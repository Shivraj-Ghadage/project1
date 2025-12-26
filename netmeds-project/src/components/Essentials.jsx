import data from "../data/homeData.json";

export default function Essentials() {
  return (
    <section>
      <h2>Common Health Issues <span className="view-all">View All</span></h2>

      <div className="grid-list">
        {data.commonIssues.map((item,i)=>(
          <div key={i} className="grid-card">
            <img src={item.img}/>
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
