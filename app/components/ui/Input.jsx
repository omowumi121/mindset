export default function Input({
    label,
    type= "text",
    placeholder,
    required = false,
    value,
    onChange

})
{
    return (
        <div className="space-y-1">
            {label && (
                <label className="text-sm font-medium text-gray-700">
                    {label}
                </label>
 )}
<input
  type={type}
  placeholder={placeholder}
  required={required}
  value={value}
  onChange={onChange}
  className="
    w-full px-3 py-2
    border rounded-md
    focus:outline-none
    focus:ring-2 focus:ring-violet-600
  "
/>

</div>
 );
}