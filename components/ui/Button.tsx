export default function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { className = "", ...rest } = props;
  return <button className={`px-3 py-2 rounded bg-black text-white ${className}`} {...rest} />;
}
