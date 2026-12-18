function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-gray-500 sm:flex-row">
        <p>© {new Date().getFullYear()} ShopApp. All rights reserved.</p>
        <p>
          Data from{" "}
          <a
            href="https://dummyjson.com"
            target="_blank"
            rel="noreferrer"
            className="text-indigo-600 hover:underline"
          >
            DummyJSON
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
