// typescript
export default function News() {
  return (
    // wrapper tag
    <>
      <h1>news page.</h1>

      <div>
        <img src={"/owl.webp"} style={{ width: 500 }} />
        <h1 style={{ fontSize: 50 }}>news title</h1>
      </div>

      <div className="my-banner">
        <img src="/images/golomt.jpg"/>
      </div>
    </>
  );
}
