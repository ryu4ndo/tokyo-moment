function App() {
  return (
    <div
      style={{
        background: "black",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: "320px",
          background: "gray",
          borderRadius: "30px",
          padding: "20px",
          color: "white",
          boxShadow: "0 0 30pxrgba(0,0,0,0.5)",
        }}
      >
        <h1 style={{ fontSize: "28px" }}>Tonight 🍷</h1>

        <p style={{ color: "#aaa" }}>
          今夜のおすすめワインスポット
        </p>

        <div
          style={{
            marginTop: "20px",
            color: "lightgray",
            borderRadius: "20px",
            padding: "16px",
          }}
        >
          <h2>麻布十番</h2>
          <p>自然派ワイン / 深夜2時まで</p>

          <button
            style={{
              marginTop: "12px",
              width: "100%",
              padding: "12px",
              border: "none",
              borderRadius: "12px",
              background: "#ff453a",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            詳しく見る
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
