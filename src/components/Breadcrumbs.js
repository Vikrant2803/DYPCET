function Breadcrumbs({ items }) {
  return (
    <nav className="flex text-sm text-gray-600 my-4 px-4">
      {items.map((item, index) => (
        <span key={index} className="flex items-center">
          <a href={item.href} className="hover:text-blue-600">
            {item.label}
          </a>
          {index < items.length - 1 && (
            <span className="mx-2 text-gray-400">{">"}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
export default Breadcrumbs;