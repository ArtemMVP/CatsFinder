
import { useState } from 'react';
export function useForm<T extends Record<string, any>>(initial: T){
  const [values, setValues] = useState<T>(initial);
  const [errors, setErrors] = useState<Record<string,string>>({});
  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>){
    const { name, value, files } = e.target as any;
    setValues(v => ({ ...v, [name]: files?.[0] ?? value }));
  }
  function setError(name: string, message: string){ setErrors(prev => ({ ...prev, [name]: message })); }
  function clearErrors(){ setErrors({}); }
  return { values, setValues, errors, setError, clearErrors, handleChange };
}
