fetch("../data.json")
  .then(res => res.json())
  .then(data => {

    document.getElementById("topbar").innerText =
      `${data.topbar.text} WhatsApp: ${data.topbar.whatsapp} | হট লাইন: ${data.topbar.hotline}`;

    document.getElementById("logo").src = data.logo;
    document.getElementById("searchIcon").src = data.icons.search;
    document.getElementById("accountIcon").src = data.icons.account;
    document.getElementById("cartIcon").src = data.icons.cart;

    const menu = document.getElementById("menuList");
    data.menu.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      menu.appendChild(li);
    });

    document.getElementById("bannerTitle").innerText = data.banner.title;
    document.getElementById("bannerSubtitle").innerText = data.banner.subtitle;
    document.getElementById("bannerImage").src = data.banner.image;
    document.getElementById("orderText").innerText = data.banner.orderText;
    document.getElementById("orderNumber").innerText = data.banner.phone;
  })
  .catch(console.error);
