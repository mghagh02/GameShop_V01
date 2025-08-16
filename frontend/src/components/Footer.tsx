const Footer = () => {
  return (
    <footer className="bg-slate-800 border-t border-slate-700 mt-auto">
      <div className="container mx-auto text-center p-4 text-slate-400">
        <p>تمامی حقوق برای GameStore محفوظ است &copy; {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
};

export default Footer;
