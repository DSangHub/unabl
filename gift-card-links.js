const flowers=document.getElementById('send-flowers');
if(flowers){
 const section=document.createElement('aside');section.id='guest-gift-cards';section.setAttribute('data-guest-only','');section.setAttribute('aria-labelledby','guest-gift-cards-title');section.className='bg-white border border-violet-200 rounded-2xl p-5 mt-6 shadow-sm';
 section.innerHTML=`<div aria-hidden="true" class="text-5xl mb-3">🎁</div>
 <h2 id="guest-gift-cards-title" class="text-2xl font-extrabold text-slate-800">Restaurant & Gift Cards</h2>
 <p class="text-slate-600 mt-2">Treat them to a meal, a favorite store, or a gift they can choose themselves.</p>
 <a href="https://www.giftcards.com/" target="_blank" rel="noopener noreferrer" class="block text-center bg-violet-800 text-white rounded-xl px-4 py-3 font-bold mt-4">Shop GiftCards.com<span class="sr-only"> (opens in a new tab)</span></a>
 <p class="text-sm text-slate-600 mt-2">Browse restaurant, retailer, and available Visa or Mastercard prepaid gift cards.</p>
 <a href="https://prezzee.com/en-us" target="_blank" rel="noopener noreferrer" class="block text-center bg-pink-700 text-white rounded-xl px-4 py-3 font-bold mt-4">Shop Prezzee eGift Cards<span class="sr-only"> (opens in a new tab)</span></a>
 <p class="text-sm text-slate-600 mt-2">Explore digital gift cards and options that let the recipient choose a brand.</p>
 <p class="text-sm text-slate-500 mt-4">Purchase and delivery are handled by the provider. Confirm the recipient, supported country, fees, and redemption terms before buying. Prepaid gift cards are separate from a cash gift to your host.</p>`;
 flowers.after(section);
}
