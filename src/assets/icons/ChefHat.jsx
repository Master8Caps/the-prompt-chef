export function ChefHat({ size = 24, color = 'currentColor', ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      {...props}
    >
      {/* Puffy hat top */}
      <path d="M12 2C9.5 2 7.3 3.2 6.2 5.1 5.1 4.6 3.8 5 3 6c-.9 1.1-.8 2.7.1 3.7.5.5.6 1.1.4 1.8-.2.5-.3 1-.3 1.5 0 1.2.6 2.2 1.5 2.8.2.1.3.3.3.5V18h14v-1.7c0-.2.1-.4.3-.5.9-.6 1.5-1.6 1.5-2.8 0-.5-.1-1-.3-1.5-.2-.7-.1-1.3.4-1.8.9-1 1-2.6.1-3.7-.8-1-2.1-1.4-3.2-.9C15.7 3.2 14.5 2 12 2z" />
      {/* Hat band */}
      <rect x="5" y="18" width="14" height="2" rx="1" fill={color} />
      {/* Band lines */}
      <rect x="6" y="20.5" width="12" height="1.5" rx=".75" fill={color} opacity="0.6" />
    </svg>
  );
}
