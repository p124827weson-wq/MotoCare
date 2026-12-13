/* Demo-only front-end shop login. This is not secure authentication. */
(function(){
  const SESSION_KEY="motocare-demo-shop-session";
  const LEGACY_DATA_KEY="motocare-demo-v1";
  const shops=[
    {shopId:"MC001",name:"蔡氏機車維修",password:"Cai@1234"},
    {shopId:"MC002",name:"林家車業",password:"Lin@1234"},
    {shopId:"MC003",name:"鄭記機車行",password:"Zheng@1234"}
  ];
  function getSession(){try{const value=JSON.parse(sessionStorage.getItem(SESSION_KEY)||"null");return shops.find(shop=>shop.shopId===value?.shopId)||null}catch{return null}}
  function dataKey(shopId){if(!shops.some(shop=>shop.shopId===shopId))throw new Error("Unknown demo shop");return LEGACY_DATA_KEY+":"+shopId}
  function logout(){sessionStorage.removeItem(SESSION_KEY);location.replace("login.html")}
  function startManagement(){
    const shop=getSession();
    if(!shop){location.replace("login.html");return}
    const name=document.getElementById("activeShopName");if(name)name.textContent=shop.name;
    const profile=document.getElementById("activeShopProfile");if(profile)profile.textContent=shop.name;
    const logoutButton=document.getElementById("logoutButton");if(logoutButton)logoutButton.addEventListener("click",logout);
    const app=document.createElement("script");app.src="app.js";document.body.appendChild(app);
  }
  function startLogin(){
    if(getSession()){location.replace("index.html");return}
    const form=document.getElementById("loginForm");if(!form)return;
    form.addEventListener("submit",event=>{
      event.preventDefault();
      const shopId=document.getElementById("shopId").value.trim().toUpperCase();
      const password=document.getElementById("password").value;
      const shop=shops.find(item=>item.shopId===shopId&&item.password===password);
      const message=document.getElementById("loginMessage");
      if(!shop){message.textContent="店家編號或密碼不正確，請再試一次。";return}
      sessionStorage.setItem(SESSION_KEY,JSON.stringify({shopId:shop.shopId}));
      location.replace("index.html");
    });
  }
  window.MotoCareAuth={shops,getSession,dataKey,logout,startManagement,startLogin};
})();

