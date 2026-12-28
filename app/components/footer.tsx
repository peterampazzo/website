import Social from "./social"

const Footer = () => {
  return (
    <footer className="w-full bg-white border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <nav aria-label="Social links" className="flex justify-center flex-nowrap items-center gap-2">
          <Social />
        </nav>
      </div>
    </footer>
  )
}

export default Footer
