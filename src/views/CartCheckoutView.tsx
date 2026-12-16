import { FormEvent, useState } from 'react';
import { BOUTIQUES } from '../data/products';
import { CartItem, CategoryId, ClientProfile, OrderRecord, Product, ViewRoute } from '../types';
import { ProductImage } from '../components/ProductImage';

interface CartCheckoutViewProps {
  cartItems: CartItem[];
  products: Product[];
  clientProfile: ClientProfile;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onPlaceOrder: (order: Omit<OrderRecord, 'orderNumber' | 'createdAt'>) => OrderRecord;
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewRoute, category?: CategoryId) => void;
}

export function CartCheckoutView({
  cartItems,
  products,
  clientProfile,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onSelectProduct,
  onNavigate,
}: CartCheckoutViewProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [giftWrap, setGiftWrap] = useState(true);
  const [giftNote, setGiftNote] = useState('');

  const [recipientName, setRecipientName] = useState(clientProfile.name);
  const [phone, setPhone] = useState(clientProfile.phone);
  const [email, setEmail] = useState(clientProfile.email);
  const [deliveryMethod, setDeliveryMethod] = useState<'courier' | 'boutique'>('courier');
  const [address, setAddress] = useState('台北市信義區松智路 17 號 8 樓');
  const [selectedBoutique, setSelectedBoutique] = useState(clientProfile.preferredBoutique || BOUTIQUES[0]);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple_pay' | 'boutique_pay'>('card');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [formError, setFormError] = useState('');

  const enrichedItems = cartItems
    .map((ci) => {
      const product = products.find((p) => p.id === ci.productId);
      if (!product) return null;
      return { ...ci, product };
    })
    .filter((x): x is CartItem & { product: Product } => x !== null);

  const subtotal = enrichedItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!recipientName.trim() || !phone.trim() || !email.trim()) {
      setFormError('請完整填寫收件人姓名、聯絡電話與電子信箱。');
      return;
    }
    if (deliveryMethod === 'courier' && !address.trim()) {
      setFormError('請填寫完整宅配收件地址。');
      return;
    }
    setFormError('');

    const created = onPlaceOrder({
      recipientName: recipientName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      deliveryMethod,
      addressOrBoutique: deliveryMethod === 'courier' ? address.trim() : selectedBoutique,
      paymentMethod,
      giftWrap,
      giftNote: giftNote.trim(),
      items: enrichedItems.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        subtitle: item.product.subtitle,
        colorName: item.colorName,
        size: item.size,
        quantity: item.quantity,
        unitPrice: item.product.price,
        image: item.product.image,
        fallbackImage: item.product.fallbackImage,
      })),
      total: subtotal,
    });

    setConfirmedOrder(created);
    setStep('confirmed');
  };

  if (step === 'confirmed' && confirmedOrder) {
    return (
      <div className="max-w-3xl w-full mx-auto px-4 md:px-8 py-8 flex flex-col gap-6">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] p-6 md:p-8 flex flex-col gap-5">
          <div className="flex items-center gap-3 border-b border-light-outline-variant pb-4">
            <span className="material-symbols-outlined text-[28px] text-light-primary">
              check_circle
            </span>
            <div>
              <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-secondary">
                ORDER CONFIRMED
              </span>
              <h1 className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-surface">
                感謝您的訂購，訂單已成立
              </h1>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[11px] tracking-[0.8px] uppercase text-light-on-surface-variant">
                訂單編號
              </span>
              <span className="font-mono font-medium tabular-nums text-light-on-surface">
                {confirmedOrder.orderNumber}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-[11px] tracking-[0.8px] uppercase text-light-on-surface-variant">
                收件與配送資訊
              </span>
              <span className="text-light-on-surface">
                {confirmedOrder.recipientName} · {confirmedOrder.addressOrBoutique}
              </span>
            </div>
          </div>

          <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-3">
            {confirmedOrder.items.map((item, idx) => (
              <div key={`${item.productId}-${idx}`} className="flex items-center justify-between text-[13px]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-16 bg-light-surface-container-low border border-light-outline-variant rounded-[2px] overflow-hidden shrink-0">
                    <ProductImage
                      src={item.image}
                      fallbackSrc={item.fallbackImage}
                      alt={item.name}
                    />
                  </div>
                  <div>
                    <p className="font-title font-bold text-light-on-surface">{item.name}</p>
                    <p className="text-[12px] text-light-on-surface-variant">
                      {item.colorName} / {item.size} × {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-mono tabular-nums text-light-on-surface">
                  NT$ {(item.unitPrice * item.quantity).toLocaleString('zh-TW')}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-light-outline-variant pt-4 flex items-center justify-between">
            <span className="font-title text-[15px] font-bold text-light-on-surface">
              實付總金額
            </span>
            <span className="font-mono text-[18px] font-medium tabular-nums text-light-primary">
              NT$ {confirmedOrder.total.toLocaleString('zh-TW')}
            </span>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('member')}
              className="px-5 py-2.5 rounded-[2px] bg-light-primary text-light-on-primary font-label text-[12px] tracking-[0.6px] font-bold cursor-pointer"
            >
              查看訂單紀錄
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'all')}
              className="px-5 py-2.5 rounded-[2px] border border-light-primary text-light-primary font-label text-[12px] tracking-[0.6px] font-bold cursor-pointer"
            >
              返回首頁繼續瀏覽
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl w-full mx-auto px-4 md:px-8 py-6 flex flex-col gap-6">
      <div className="flex items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
        <div className="flex flex-col gap-1">
          <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-secondary">
            {step === 'bag' ? 'SHOPPING BAG' : 'BOUTIQUE CHECKOUT'}
          </span>
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold text-light-on-surface">
            {step === 'bag' ? '我的購物袋' : '填寫配送與付款資訊'}
          </h1>
        </div>

        {step === 'checkout' && (
          <button
            type="button"
            onClick={() => setStep('bag')}
            className="font-label text-[12px] tracking-[0.6px] font-bold text-light-primary hover:underline cursor-pointer"
          >
            ← 返回購物袋
          </button>
        )}
      </div>

      {enrichedItems.length === 0 ? (
        <div className="py-16 px-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] flex flex-col items-center text-center gap-3">
          <span className="material-symbols-outlined text-[36px] text-light-on-surface-variant">
            shopping_bag
          </span>
          <p className="font-title text-[16px] font-bold text-light-on-surface">
            您的購物袋目前沒有商品
          </p>
          <p className="font-body text-[13px] text-light-on-surface-variant">
            立即探索 LOEWE 2026 秋冬全新皮件、服飾與居家香氛作品。
          </p>
          <button
            type="button"
            onClick={() => onNavigate('catalog', 'all')}
            className="mt-2 px-6 py-2.5 rounded-[2px] bg-light-primary text-light-on-primary font-label text-[12px] tracking-[0.6px] font-bold cursor-pointer"
          >
            瀏覽全系列目錄
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Bag Items OR Checkout Form */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {step === 'bag' ? (
              <>
                {enrichedItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] p-4 flex gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item.product)}
                      className="w-24 md:w-28 aspect-[3/4] bg-light-surface-container-low border border-light-outline-variant rounded-[2px] overflow-hidden shrink-0 cursor-pointer"
                    >
                      <ProductImage
                        src={item.product.image}
                        fallbackSrc={item.product.fallbackImage}
                        alt={item.product.name}
                      />
                    </button>

                    <div className="flex-1 flex flex-col justify-between gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <button
                            type="button"
                            onClick={() => onSelectProduct(item.product)}
                            className="font-title text-[15px] font-bold text-light-on-surface text-left hover:text-light-primary cursor-pointer"
                          >
                            {item.product.name}
                          </button>
                          <p className="font-body text-[12px] text-light-on-surface-variant mt-0.5">
                            {item.product.subtitle}
                          </p>
                          <div className="flex items-center gap-2 mt-1.5 text-[12px] text-light-on-surface-variant">
                            <span
                              style={{ backgroundColor: item.colorHex }}
                              className="w-2.5 h-2.5 rounded-full border border-light-outline-variant"
                            />
                            <span>{item.colorName}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.size}</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`移除 ${item.product.name}`}
                          className="p-1 text-light-on-surface-variant hover:text-light-error cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center border border-light-outline-variant rounded-[2px] bg-light-surface-container-low">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label="減少數量"
                            className="w-8 h-8 inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[16px]">remove</span>
                          </button>
                          <span className="w-8 text-center font-mono text-[13px] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label="增加數量"
                            className="w-8 h-8 inline-flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[16px]">add</span>
                          </button>
                        </div>

                        <span className="font-mono text-[14px] font-medium tabular-nums text-light-on-surface">
                          NT$ {(item.product.price * item.quantity).toLocaleString('zh-TW')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Complimentary Gift Packaging */}
                <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] p-4 flex flex-col gap-3">
                  <label className="flex items-center justify-between gap-3 cursor-pointer">
                    <div className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={giftWrap}
                        onChange={(e) => setGiftWrap(e.target.checked)}
                        className="w-4 h-4 accent-light-primary rounded-[2px]"
                      />
                      <span className="font-title text-[14px] font-bold text-light-on-surface">
                        附贈 LOEWE 經典專屬禮盒與祝福卡片
                      </span>
                    </div>
                    <span className="font-mono text-[12px] text-light-primary">免費</span>
                  </label>
                  {giftWrap && (
                    <textarea
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      rows={2}
                      placeholder="輸入禮品卡片留言（選填，限 120 字）"
                      maxLength={120}
                      className="w-full p-2.5 rounded-[2px] bg-light-surface-container-low border border-light-outline-variant font-body text-[13px] text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
                    />
                  )}
                </div>
              </>
            ) : (
              <form
                id="checkout-form"
                onSubmit={handleCheckoutSubmit}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] p-5 md:p-6 flex flex-col gap-5"
              >
                {formError && (
                  <div className="p-3 bg-light-error-container text-light-on-error-container text-[13px] rounded-[2px] flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">error</span>
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                      收件人姓名 *
                    </span>
                    <input
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      required
                      className="px-3 py-2.5 rounded-[2px] bg-light-surface-container-low border border-light-outline-variant font-body text-[14px] focus:border-light-primary focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                      聯絡電話 *
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="px-3 py-2.5 rounded-[2px] bg-light-surface-container-low border border-light-outline-variant font-body text-[14px] focus:border-light-primary focus:outline-none"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                    電子信箱（接收訂單確認函）*
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="px-3 py-2.5 rounded-[2px] bg-light-surface-container-low border border-light-outline-variant font-body text-[14px] focus:border-light-primary focus:outline-none"
                  />
                </label>

                {/* Delivery Method */}
                <div className="flex flex-col gap-2">
                  <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                    配送方式
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('courier')}
                      className={`p-3 rounded-[2px] border text-left cursor-pointer ${
                        deliveryMethod === 'courier'
                          ? 'border-light-primary bg-light-surface-container-low'
                          : 'border-light-outline-variant'
                      }`}
                    >
                      <p className="font-title text-[14px] font-bold text-light-on-surface">
                        全台免費專人宅配
                      </p>
                      <p className="text-[12px] text-light-on-surface-variant mt-0.5">
                        2–3 個工作日送達
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('boutique')}
                      className={`p-3 rounded-[2px] border text-left cursor-pointer ${
                        deliveryMethod === 'boutique'
                          ? 'border-light-primary bg-light-surface-container-low'
                          : 'border-light-outline-variant'
                      }`}
                    >
                      <p className="font-title text-[14px] font-bold text-light-on-surface">
                        指定精品專櫃取貨
                      </p>
                      <p className="text-[12px] text-light-on-surface-variant mt-0.5">
                        最快當日備妥通知領取
                      </p>
                    </button>
                  </div>
                </div>

                {deliveryMethod === 'courier' ? (
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                      宅配收件地址 *
                    </span>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                      className="px-3 py-2.5 rounded-[2px] bg-light-surface-container-low border border-light-outline-variant font-body text-[14px] focus:border-light-primary focus:outline-none"
                    />
                  </label>
                ) : (
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                      選擇取貨專櫃
                    </span>
                    <select
                      value={selectedBoutique}
                      onChange={(e) => setSelectedBoutique(e.target.value)}
                      className="px-3 py-2.5 rounded-[2px] bg-light-surface-container-low border border-light-outline-variant font-body text-[14px] focus:border-light-primary focus:outline-none"
                    >
                      {BOUTIQUES.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                {/* Payment Method */}
                <div className="flex flex-col gap-2">
                  <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                    付款方式
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    {[
                      { id: 'card' as const, label: '信用卡一次 / 分期' },
                      { id: 'apple_pay' as const, label: 'Apple Pay' },
                      { id: 'boutique_pay' as const, label: '專櫃取貨現場付款' },
                    ].map((pm) => (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id)}
                        className={`px-3 py-2.5 rounded-[2px] border font-body text-[13px] cursor-pointer ${
                          paymentMethod === pm.id
                            ? 'bg-light-primary text-light-on-primary border-light-primary font-bold'
                            : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant'
                        }`}
                      >
                        {pm.label}
                      </button>
                    ))}
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Order Summary */}
          <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] p-5 md:p-6 flex flex-col gap-4 lg:sticky lg:top-24">
            <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-light-on-surface border-b border-light-outline-variant pb-3">
              訂單摘要
            </h2>

            <div className="flex flex-col gap-2.5 text-[14px]">
              <div className="flex items-center justify-between">
                <span className="text-light-on-surface-variant">商品小計</span>
                <span className="font-mono tabular-nums text-light-on-surface">
                  NT$ {subtotal.toLocaleString('zh-TW')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-light-on-surface-variant">精品專人配送</span>
                <span className="font-mono tabular-nums text-light-primary">NT$ 0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-light-on-surface-variant">經典禮盒包裝</span>
                <span className="font-mono tabular-nums text-light-on-surface">
                  {giftWrap ? '免費附贈' : '未選擇'}
                </span>
              </div>
            </div>

            <div className="border-t border-light-outline-variant pt-4 flex items-center justify-between">
              <span className="font-title text-[15px] font-bold text-light-on-surface">
                預估總金額
              </span>
              <span className="font-mono text-[18px] font-medium tabular-nums text-light-primary">
                NT$ {subtotal.toLocaleString('zh-TW')}
              </span>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 px-6 rounded-[2px] bg-light-primary text-light-on-primary font-label text-[13px] tracking-[0.6px] font-bold hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                前往結帳
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full py-3 px-6 rounded-[2px] bg-light-primary text-light-on-primary font-label text-[13px] tracking-[0.6px] font-bold hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                確認送出訂單
              </button>
            )}

            <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
              所有商品均享 14 天鑑賞期與免費退換貨服務。如有疑問歡迎聯繫台北精品專櫃顧問。
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
