function App() {
  const name = '홍길동';
  const fruits = ['사과', '바나나', '포도'];
  const isLogin = true;

  return (
    <div>
      <h1>안녕하세요, {name}님</h1>

      {isLogin ? <p>로그인 상태입니다.</p> : <p>로그아웃 상태입니다.</p>}

      <h2>좋아하는 과일</h2>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
