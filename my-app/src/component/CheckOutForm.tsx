
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  validateCheckOut,
  type CheckOutData,
} from "../../Validation/CheckOutFormValidation";

interface CheckOutFormProps {
  total: number;
  onCancel: () => void;
  onComplete: () => void;
}

export default function CheckOutForm({
  total,
  onCancel,
  onComplete,
}: CheckOutFormProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [formData, setFormData] = useState<CheckOutData>({
    fullName: "",
    email: "",
    address: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    address: false,
  });

  const validation = validateCheckOut(formData);
  const isFormValid = Object.values(validation).every(Boolean);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();

    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousBodyOverflow;
    };
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    if (!isFormValid) return;
    onComplete();
    setOrderConfirmed(true);
  };

  return (
    <dialog
      ref={dialogRef}
      className="checkout-dialog"
      aria-modal="true"
      aria-labelledby="checkout-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      {orderConfirmed ? (
        <section className="order-confirmation">
          <p className="checkout-kicker">Order complete</p>
          <span className="confirmation-icon" aria-hidden="true">✓</span>
          <h2 id="checkout-dialog-title">
            Thanks, {formData.fullName.trim().split(/\s+/)[0]}!
          </h2>
          <p>Your order is confirmed. Your cart has been cleared.</p>
          <button type="button" onClick={onCancel}>
            Continue shopping
          </button>
        </section>
      ) : (
        <section className="checkout-dialog-content">
          <p className="checkout-kicker">Checkout form</p>
          <h2 id="checkout-dialog-title">Complete your order</h2>
          <form className="checkout-form" noValidate onSubmit={handleSubmit}>
            <label>
              Full name
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                aria-invalid={(submitted || touched.fullName) && !validation.fullname}
                aria-describedby="checkout-name-error"
                onChange={handleChange}
                onBlur={() => setTouched((prev) => ({ ...prev, fullName: true }))}
              />
            </label>
            {(submitted || touched.fullName) && !validation.fullname && (
              <p className="checkout-error" id="checkout-name-error" role="alert">
                Please enter a valid full name.
              </p>
            )}

            <label>
              Email
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                aria-invalid={(submitted || touched.email) && !validation.email}
                aria-describedby="checkout-email-error"
                onChange={handleChange}
                onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
              />
            </label>
            {(submitted || touched.email) && !validation.email && (
              <p className="checkout-error" id="checkout-email-error" role="alert">
                Enter a valid email address.
              </p>
            )}

            <label>
              Address
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={formData.address}
                aria-invalid={(submitted || touched.address) && !validation.address}
                aria-describedby="checkout-address-error"
                onChange={handleChange}
                onBlur={() => setTouched((prev) => ({ ...prev, address: true }))}
              />
            </label>
            {(submitted || touched.address) && !validation.address && (
              <p className="checkout-error" id="checkout-address-error" role="alert">
                Please enter a valid address.
              </p>
            )}

            <p className="checkout-form-total">Total: ${total.toFixed(2)}</p>
            <button
              className="checkout-submit"
              type="submit"
              disabled={!isFormValid}
            >
              Place order · ${total.toFixed(2)}
            </button>
            <p className="checkout-form-hint">Disabled until every field is valid.</p>
          </form>
        </section>
      )}
    </dialog>
  );
}
