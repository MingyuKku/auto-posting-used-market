/** 홈 화면 아이콘: 가격표 모양. 글꼴을 받아 오지 않도록 도형만 쓴다. */
export function AppMark({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#1f4fd6",
      }}
    >
      <div
        style={{
          width: size * 0.54,
          height: size * 0.54,
          display: "flex",
          transform: "rotate(45deg)",
          borderRadius: `${size * 0.04}px ${size * 0.14}px ${size * 0.14}px ${size * 0.14}px`,
          background: "#ffffff",
        }}
      >
        <div
          style={{
            width: size * 0.1,
            height: size * 0.1,
            marginTop: size * 0.07,
            marginLeft: size * 0.07,
            borderRadius: size,
            background: "#1f4fd6",
          }}
        />
      </div>
    </div>
  );
}
