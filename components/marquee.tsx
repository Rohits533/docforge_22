const items = ["MERGE PDF","SPLIT PDF","TEXT → PDF","PDF → IMAGE","SEARCH & HIGHLIGHT","WATERMARK","COMPRESS","UNLOCK","ROTATE","PAGE NUMBERS"];
export function Marquee() {
  const row = [...items, ...items];
  return (
    <section className="bg-[#171e19] border-b-2 border-black py-5 overflow-hidden">
      <div className="marquee-track">
        {row.map((it, i) => (
          <span key={i} className="mx-8 font-display font-extrabold text-2xl text-[#b7c6c2] opacity-50 whitespace-nowrap">
            {it} <span className="ml-8">•</span>
          </span>
        ))}
      </div>
    </section>
  );
}
