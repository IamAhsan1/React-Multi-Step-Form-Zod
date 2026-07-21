import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

// 1. Declare Zod Validation Schemas for each step independently
const accountSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters long"),
  email: z.string().email("Please provide a valid corporate email address"),
  password: z.string()
    .min(6, "Password must be at least 6 characters")
    .regex(/[0-9]/, "Password must contain at least one numeric number")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one special symbol")
});

const addressSchema = z.object({
  street: z.string().min(5, "Street address configuration is too short"),
  city: z.string().min(2, "City designation requires explicit spelling"),
  zipCode: z.string().regex(/^\d{5}$/, "Zip code must be exactly a 5-digit sequence")
});

const paymentSchema = z.object({
  cardNumber: z.string().regex(/^\d{16}$/, "Credit card reference must be exactly 16 digits"),
  cvv: z.string().regex(/^\d{3}$/, "CVV safety token must be exactly 3 digits")
});

// Master consolidated list of validations matching our workflow steps
const stepSchemas = [accountSchema, addressSchema, paymentSchema];

export default function RegistrationWizard() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formDataSummary, setFormDataSummary] = useState(null);

  // 2. Initialize React Hook Form with Zod validation hooks
  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isValid }
  } = useForm({
    resolver: zodResolver(stepSchemas[currentStep]), // Swaps schema dynamically based on active step!
    mode: "onTouched" // Validation rules check when a user clicks away from a field
  });

  // Handle advancing forward step by step
  const handleNextStep = async () => {
    // Force target field validation tracking ahead of state movement
    const fieldsToValidate = currentStep === 0 
      ? ['username', 'email', 'password'] 
      : ['street', 'city', 'zipCode'];

    const isStepValid = await trigger(fieldsToValidate);
    if (isStepValid) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePreviousStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  // Final submission processing logic triggered on Step 3 success
  const onFinalSubmit = (data) => {
    console.log("Form payload compiled successfully:", data);
    setFormDataSummary(data); // Render data recap onto the layout screen
  };

  return (
    <div>
      
      <main style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto', fontFamily: 'sans-serif' }}>
        <h2>Registration Setup Wizard</h2>
        
        {/* Step Progress Visual Tracker Indicator Elements */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          {['1. Account', '2. Address', '3. Payment'].map((name, idx) => (
            <div key={name} style={{
              flex: 1, padding: '8px', textAlign: 'center', borderRadius: '4px',
              background: idx === currentStep ? '#007bff' : '#eee',
              color: idx === currentStep ? '#fff' : '#333',
              fontWeight: 'bold', fontSize: '14px'
            }}>{name}</div>
          ))}
        </div>

        {formDataSummary ? (
          <div style={{ background: '#d4edda', padding: '15px', borderRadius: '4px' }}>
            <h3>🎉 Order Submitted!</h3>
            <pre style={{ background: '#fff', padding: '10px', overflowX: 'auto' }}>
              {JSON.stringify(formDataSummary, null, 2)}
            </pre>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onFinalSubmit)} style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
            
            {/* STEP 1 FIELDS: ACCOUNT INFORMATION */}
            {currentStep === 0 && (
              <div>
                <label style={{ display: 'block', marginBottom: '5px' }}>Username</label>
                <input {...register('username')} style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
                {errors.username && <p style={{ color: 'red', marginTop: '-5px', fontSize: '13px' }}>{errors.username.message}</p>}

                <label style={{ display: 'block', marginBottom: '5px' }}>Email Address</label>
                <input {...register('email')} style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
                {errors.email && <p style={{ color: 'red', marginTop: '-5px', fontSize: '13px' }}>{errors.email.message}</p>}

                <label style={{ display: 'block', marginBottom: '5px' }}>Password</label>
                <input type="password" {...register('password')} style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
                {errors.password && <p style={{ color: 'red', marginTop: '-5px', fontSize: '13px' }}>{errors.password.message}</p>}
              </div>
            )}

            {/* STEP 2 FIELDS: SHIPPING LOCATION */}
            {currentStep === 1 && (
              <div>
                <label style={{ display: 'block', marginBottom: '5px' }}>Street Address</label>
                <input {...register('street')} style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
                {errors.street && <p style={{ color: 'red', marginTop: '-5px', fontSize: '13px' }}>{errors.street.message}</p>}

                <label style={{ display: 'block', marginBottom: '5px' }}>City</label>
                <input {...register('city')} style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
                {errors.city && <p style={{ color: 'red', marginTop: '-5px', fontSize: '13px' }}>{errors.city.message}</p>}

                <label style={{ display: 'block', marginBottom: '5px' }}>Zip Code</label>
                <input {...register('zipCode')} style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
                {errors.zipCode && <p style={{ color: 'red', marginTop: '-5px', fontSize: '13px' }}>{errors.zipCode.message}</p>}
              </div>
            )}

            {/* STEP 3 FIELDS: TRANSACTION METRICS */}
            {currentStep === 2 && (
              <div>
                <label style={{ display: 'block', marginBottom: '5px' }}>Card Number</label>
                <input {...register('cardNumber')} placeholder="16 digits" style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
                {errors.cardNumber && <p style={{ color: 'red', marginTop: '-5px', fontSize: '13px' }}>{errors.cardNumber.message}</p>}

                <label style={{ display: 'block', marginBottom: '5px' }}>CVV Security Code</label>
                <input type="password" {...register('cvv')} placeholder="3 digits" style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
                {errors.cvv && <p style={{ color: 'red', marginTop: '-5px', fontSize: '13px' }}>{errors.cvv.message}</p>}
              </div>
            )}

            {/* ACTION FOOTER STEERING CONTROLS */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
              {currentStep > 0 && (
                <button type="button" onClick={handlePreviousStep} style={{ padding: '8px 16px', background: '#6c757d', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                  Back
                </button>
              )}
              
              {currentStep < 2 ? (
                <button type="button" onClick={handleNextStep} style={{ padding: '8px 16px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', marginLeft: 'auto' }}>
                  Continue
                </button>
              ) : (
                <button type="submit" style={{ padding: '8px 16px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', marginLeft: 'auto' }}>
                  Complete Order
                </button>
              )}
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
