const user_mobile = 12345678910;
const user_pin = 1234;
let money = 45000;

getId('money').innerText = money;

const cards = document.querySelectorAll(".cards");

const addMoneyHtml = `
<div class="flex justify-between items-center">
            <h3
              id="card_content_title"
              class="text-lg text-black font-semibold"
            >
              Add Money
            </h3>
          </div>

          <form class="bg-white w-full flex flex-col gap-5 p-8 rounded-3xl">
            <div class="flex flex-col gap-2">
              <label for="bank" class="text-base text-[#080808] font-medium"
                >Select A Bank</label
              >
              <select
                name="bank"
                id="bank"
                class="select w-full h-fit rounded-4xl px-5 py-4 bg-[#F4F5F7] text-[#080808] text-base"
              >
                <option value="" disabled selected>Select bank</option>
                <option value="asha">Asha</option>
                <option value="asia">Asia</option>
                <option value="agroni">Agroni</option>
              </select>
            </div>
            <div class="flex flex-col gap-2">
              <label for="number" class="text-base text-[#080808] font-medium"
                >Bank Account Number</label
              >
              <input
                type="text"
                name="number"
                id="number"
                placeholder="Enter 11 digit account number"
                class="bg-[#F4F5F7] px-5 py-4 rounded-4xl text-[#080808] text-base"
              />
            </div>
            <div class="flex flex-col gap-3">
              <label for="amount" class="text-base text-[#080808] font-medium"
                >Amount to Add</label
              >
              <input
                type="text"
                name="amount"
                id="amount"
                placeholder="Add amount to withdraw"
                class="bg-[#F4F5F7] px-5 py-4 rounded-4xl text-[#080808] text-base"
              />
            </div>
            <div class="flex flex-col gap-3">
              <label for="pin" class="text-base text-[#080808] font-medium"
                >Pin Number</label
              >
              <input
                type="text"
                name="pin"
                id="pin"
                placeholder="Enter 4 digit pin number"
                class="bg-[#F4F5F7] px-5 py-4 rounded-4xl text-[#080808] text-base"
              />
            </div>
            <button
            type="button"
              id="add_money_btn"
              class="bg-[#0874F2] text-white text-xl font-semibold rounded-4xl px-5 py-4 cursor-pointer"
            >
              Add Money
            </button>
          </form>
`;

const transactions = `
<div class="flex justify-between items-center">
          <h3 id="card_content_title" class="text-lg text-black font-semibold">Transaction History</h3>
          <span id="card_content_more" class="text-sm text-[#08080880] font-medium">View All</span>
        </div>
<div class="grid gap-3">

          <div class="flex justify-between items-center bg-white rounded-xl border border-gray-200 p-3">

            <div class="flex gap-2 items-center">
              <div class="p-2 rounded-[50%] bg-[#08080815] flex justify-center items-center">
                <img src="assets/wallet1.png" alt="" class="w-6 h-6"/>
              </div>
              <div class="flex flex-col">
                <h3 class="text-[#000000cc] text-lg font-semibold">Electricity Bill</h3>
                <span class="text-sm text-[#080808c2]">Today 01:44 AM</span>
              </div>
            </div>

            <i class="fa-solid fa-ellipsis-vertical text-[#000000cc] text-2xl"></i>

          </div>

          <div class="flex justify-between items-center bg-white rounded-xl border border-gray-200 p-3">

            <div class="flex gap-2 items-center">
              <div class="p-2 rounded-[50%] bg-[#08080815] flex justify-center items-center">
                <img src="assets/wallet1.png" alt="" class="w-6 h-6"/>
              </div>
              <div class="flex flex-col">
                <h3 class="text-[#000000cc] text-lg font-semibold">Electricity Bill</h3>
                <span class="text-sm text-[#080808c2]">Today 01:44 AM</span>
              </div>
            </div>

            <i class="fa-solid fa-ellipsis-vertical text-[#000000cc] text-2xl"></i>

          </div>

          <div class="flex justify-between items-center bg-white rounded-xl border border-gray-200 p-3">

            <div class="flex gap-2 items-center">
              <div class="p-2 rounded-[50%] bg-[#08080815] flex justify-center items-center">
                <img src="assets/wallet1.png" alt="" class="w-6 h-6"/>
              </div>
              <div class="flex flex-col">
                <h3 class="text-[#000000cc] text-lg font-semibold">Electricity Bill</h3>
                <span class="text-sm text-[#080808c2]">Today 01:44 AM</span>
              </div>
            </div>

            <i class="fa-solid fa-ellipsis-vertical text-[#000000cc] text-2xl"></i>

          </div>

        </div>
`;

const cashout = `
<div class="flex justify-between items-center">
          <h3 id="card_content_title" class="text-lg text-black font-semibold">Cash Out</h3>
        </div>

        <form class="bg-white w-full flex flex-col gap-5 p-8 rounded-3xl">

          <div class="flex flex-col gap-2">
            <label for="agent_number" class="text-base text-[#080808] font-medium"
              >Agent Number</label
            >
            <input
              type="text"
              name="number"
              id="agent_number"
              placeholder="Enter 11 digit number"
              class="bg-[#F4F5F7] px-5 py-4 rounded-4xl text-[#080808] text-base"
            />
          </div>
          <div class="flex flex-col gap-3">
            <label for="cashout_amount" class="text-base text-[#080808] font-medium"
              >Amount</label
            >
            <input
              type="text"
              name="amount"
              id="cashout_amount"
              placeholder="Enter amount to withdraw"
              class="bg-[#F4F5F7] px-5 py-4 rounded-4xl text-[#080808] text-base"
            />
          </div>
          <div class="flex flex-col gap-3">
            <label for="pin" class="text-base text-[#080808] font-medium"
              >Pin Number</label
            >
            <input
              type="text"
              name="pin"
              id="pin"
              placeholder="Enter 4 digit pin number"
              class="bg-[#F4F5F7] px-5 py-4 rounded-4xl text-[#080808] text-base"
            />
          </div>
          <button
            type="button"
            id="cashout_btn"
            class="bg-[#0874F2] text-white text-xl font-semibold rounded-4xl px-5 py-4 cursor-pointer"
          >
            Withdraw Money
          </button>
        </form>
`;

const transfer = `
<div class="flex justify-between items-center">
          <h3 id="card_content_title" class="text-lg text-black font-semibold">Transfer Money</h3>
        </div>

        <form class="bg-white w-full flex flex-col gap-5 p-8 rounded-3xl">

          <div class="flex flex-col gap-2">
            <label for="number" class="text-base text-[#080808] font-medium"
              >User Account Number</label
            >
            <input
              type="text"
              name="number"
              id="number"
              placeholder="Enter 11 digit number"
              class="bg-[#F4F5F7] px-5 py-4 rounded-4xl text-[#080808] text-base"
            />
          </div>
          <div class="flex flex-col gap-3">
            <label for="cashout_amount" class="text-base text-[#080808] font-medium"
              >Amount</label
            >
            <input
              type="text"
              name="amount"
              id="cashout_amount"
              placeholder="Enter amount to transfer"
              class="bg-[#F4F5F7] px-5 py-4 rounded-4xl text-[#080808] text-base"
            />
          </div>
          <div class="flex flex-col gap-3">
            <label for="pin" class="text-base text-[#080808] font-medium"
              >Pin Number</label
            >
            <input
              type="text"
              name="pin"
              id="pin"
              placeholder="Enter 4 digit pin number"
              class="bg-[#F4F5F7] px-5 py-4 rounded-4xl text-[#080808] text-base"
            />
          </div>
          <button
            id="transfer_btn"
            class="bg-[#0874F2] text-white text-xl font-semibold rounded-4xl px-5 py-4 cursor-pointer"
          >
            Send Now
          </button>
        </form>
`;

const getbonus = `
<div class="flex justify-between items-center">
          <h3 id="card_content_title" class="text-lg text-black font-semibold">Get Bonus</h3>
        </div>

        <form class="bg-white w-full flex flex-col gap-5 p-8 rounded-3xl">
          
          <div class="flex flex-col gap-3">
            <label for="coupon" class="text-base text-[#080808] font-medium"
              >Enter Bonus Coupon</label
            >
            <input
              type="text"
              name="coupon"
              id="coupon"
              placeholder="Enter your coupon"
              class="bg-[#F4F5F7] px-5 py-4 rounded-4xl text-[#080808] text-base"
            />
          </div>
          <button
            class="bg-[#0874F2] text-white text-xl font-semibold rounded-4xl px-5 py-4 cursor-pointer"
          >
            Get Bonus
          </button>

        </form>
`;

const paybill = `
<div class="flex justify-between items-center">
          <h3 id="card_content_title" class="text-lg text-black font-semibold">Pay Bill</h3>
        </div>

        <form class="bg-white w-full flex flex-col gap-5 p-8 rounded-3xl">
          <div class="flex flex-col gap-2">
            <label for="bank" class="text-base text-[#080808] font-medium"
              >Select To Pay</label
            >
            <select
              name="bank"
              id="bank"
              class="select w-full h-fit rounded-4xl px-5 py-4 bg-[#F4F5F7] text-[#080808] text-base"
            >
              <option value="" disabled selected>Select bank</option>
              <option value="asha">Asha</option>
              <option value="asia">Asia</option>
              <option value="agroni">Agroni</option>
            </select>
          </div>
          <div class="flex flex-col gap-2">
            <label for="number" class="text-base text-[#080808] font-medium"
              >Biller Account Number</label
            >
            <input
              type="text"
              name="number"
              id="number"
              placeholder="Enter account number"
              class="bg-[#F4F5F7] px-5 py-4 rounded-4xl text-[#080808] text-base"
            />
          </div>
          <div class="flex flex-col gap-3">
            <label for="amount" class="text-base text-[#080808] font-medium"
              >Amount to Pay</label
            >
            <input
              type="text"
              name="amount"
              id="amount"
              placeholder="Add Amount to pay"
              class="bg-[#F4F5F7] px-5 py-4 rounded-4xl text-[#080808] text-base"
            />
          </div>
          <div class="flex flex-col gap-3">
            <label for="pin" class="text-base text-[#080808] font-medium"
              >Pin Number</label
            >
            <input
              type="text"
              name="pin"
              id="pin"
              placeholder="Enter 4 digit pin number"
              class="bg-[#F4F5F7] px-5 py-4 rounded-4xl text-[#080808] text-base"
            />
          </div>
          <button
            class="bg-[#0874F2] text-white text-xl font-semibold rounded-4xl px-5 py-4 cursor-pointer"
          >
            Pay Now
          </button>
        </form>
`;

let card_content = getId("card_content");

card_content.innerHTML = transactions;

for (const card of cards) {
  card.addEventListener("click", () => {
    for (const c of cards) {
      c.className =
        "flex flex-col justify-center items-center gap-2 border border-gray-300 rounded-xl p-5 cursor-pointer cards";
    }

    card.className =
      "flex flex-col justify-center items-center gap-2 border border-gray-300 rounded-xl p-5 cursor-pointer cards active-card";

    const text = card.childNodes[3].innerText.toLowerCase().split(" ").join("");

    if (text === "addmoney") {

      card_content.innerHTML = addMoneyHtml;

      // Add money section

      const add_money_btn = getId("add_money_btn");

      add_money_btn.addEventListener("click", (e) => {
        e.preventDefault();

        const bank = getId("bank").value;
        const number = getValueNum("number");
        const amount = getValueNum("amount");
        const pin = getValueNum("pin");

        if (pin === user_pin) {
          money += amount;
          getId("money").innerText = money;
        } else {
          alert("Pin number is not matched!");
        }
      });

    } else if (text === "cashout") {
      card_content.innerHTML = cashout;

      // Cash out section

      const cashout_btn = getId("cashout_btn");

      cashout_btn.addEventListener("click", (e) => {
        e.preventDefault();

        const number = getId("agent_number").value;
        const amount = getValueNum("cashout_amount");
        const pin = getValueNum("pin");

        if (number.length === 11) {
          if (pin === user_pin) {
            money -= amount;
            getId("money").innerText = money;
          } else {
            alert("Pin number is not matched!");
          }
        }else{
          alert('Please enter valid agent number!')
        }

      });
      
    } else if (text === "transfer") {
      card_content.innerHTML = transfer;
    } else if (text === "getbonus") {
      card_content.innerHTML = getbonus;
    } else if (text === "paybill") {
      card_content.innerHTML = paybill;
    } else {
      card_content.innerHTML = transactions;
    }
  });
}

function getId(id) {
  return document.getElementById(id);
}

function getValueNum(id){
  return parseInt(document.getElementById(id).value);
}