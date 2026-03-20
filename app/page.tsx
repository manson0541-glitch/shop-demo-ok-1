export default function Home() {
  return (
    <main style={{ padding: 40, fontFamily: 'Arial' }}>
      <h1>电商后台系统（演示版）</h1>
      <p>✅ 部署成功！</p>

      <div style={{ marginTop: 20 }}>
        <h2>卖家数据</h2>
        <ul>
          <li>完成订单：128</li>
          <li>处理中订单：23</li>
          <li>总收益：$8,520</li>
          <li>等级：高级卖家（35%）</li>
        </ul>
      </div>

      <div style={{ marginTop: 20 }}>
        <h2>管理员功能</h2>
        <ul>
          <li>查看卖家</li>
          <li>代下单</li>
          <li>审核提现</li>
        </ul>
      </div>
    </main>
  );
}