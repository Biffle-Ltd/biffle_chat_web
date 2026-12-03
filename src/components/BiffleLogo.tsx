type BiffleLogoProps = {
  className?: string;
};

/** Full square mark, same treatment as the agency and safety consoles. */
export default function BiffleLogo({ className = "size-10" }: BiffleLogoProps) {
  return (
    <img
      src="/biffle_logo_new.png"
      alt=""
      width={512}
      height={512}
      className={`block shrink-0 object-cover ${className}`}
    />
  );
}
