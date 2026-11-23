import { Link, router, usePage } from '@inertiajs/react'
import React, { useState, useEffect, useRef } from 'react'
import { NavMenuRecords } from '../../../DataStructures/ui_builder_interfaces'
import { Language } from '../../../ui/ui_interfaces'
import DesktopDropdown from './DesktopDropdown'
import MobileDropdown from './MobileDropdown'
import SearchButton from '../../../ui/button/SearchButton'

/**
 *on mobile h-12
 on md: h-20 & h-14
 */
const Navbar = () => {
  const [search, setSearch] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)
  const [selectedOption, setSelectedOption] = useState('ABOUT K-RERA')
  const headerRef = useRef<HTMLElement>(null)
  const [headerHeight, setHeaderHeight] = useState<number>()

  useEffect(() => {
    const header = headerRef.current
    if (!header) return
    const updateHeight = () => setHeaderHeight(header.getBoundingClientRect().height)
    const observer = new ResizeObserver(updateHeight)
    observer.observe(header)
    updateHeight()
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (showDropdown) {
      document.body.style.overflow = 'hidden'
      document.documentElement.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
  }, [showDropdown])

  const nav = usePage().props.nav as NavMenuRecords[]
  const lang = usePage().props.lang as Language | undefined

  const toggleDropdown = (): void => {
    setShowDropdown((previous) => {
      if (!previous) {
        setSelectedOption('ABOUT K-RERA')
      }
      return !previous
    })
  }

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    router.get(`/search?search=${search}&lang=${lang}`)
  }

  const selectDropdown = (option: string): void => {
    const isMobileAccordion = window.innerWidth < 768
    setShowDropdown(true)
    setSelectedOption((previous) =>
      isMobileAccordion && previous === option ? '' : option
    )
  }

  const langToggle = () => {
    router.reload({
      data: {
        lang: lang == null || lang == 'en' ? 'mal' : 'en',
      },
    })
  }

  const url = usePage().url
  const pathname = url.split(/[?#]/, 1)[0]
  const isHome = pathname === '/' || pathname.startsWith('/explore-projects') || pathname.startsWith('/complaint-list') || pathname.startsWith('/data-dashboard')

  return (
    <>
      {!isHome && <div className="h-[112px] lg:h-[128px] w-full" style={{ height: headerHeight }} aria-hidden="true" />}
      <nav 
        ref={headerRef}
        lang={lang === 'mal' ? 'ml' : 'en'}
        style={{
          ...(lang === 'mal' ? { fontFamily: '"Anek Malayalam", sans-serif' } : {}),
          '--header-height': `${headerHeight ?? 128}px`,
        } as React.CSSProperties}
        className={`fixed top-0 left-0 right-0 z-[9999] w-full px-4 py-4 md:px-8 lg:px-12 lg:py-6 font-urbanist transition-all duration-300`}
      >
        {/* Thin blue bar at the very top */}
        <div className="absolute top-0 left-0 right-0 h-6 md:h-8 bg-[#085484] -z-10" />

        <div className='relative flex min-h-[80px] items-center justify-between gap-3 rounded-lg bg-white px-3 shadow-md sm:px-6 md:px-10 lg:px-12'>
          <div className='flex h-full min-w-0 items-center py-2'>
            <Link as='a' href='/' aria-label='K-RERA home' data-a11y-underline-control className='flex h-full items-center'>
              <img src={'/logov2.svg'} alt='K-RERA Logo' className='h-[40px] md:h-[50px] w-auto max-w-full object-contain' />
            </Link>
          </div>

          {/* MIDDLE: Desktop Links (Hidden on mobile/tablet, shown on desktop xl+) */}
          <div className='desktop-nav-links hidden min-w-0 flex-1 justify-end xl:flex'>
            <div className='flex w-full min-w-0 items-center justify-end'>
              <DesktopDropdown nav={nav} lang={lang as Language} />
            </div>
          </div>

          {/* RIGHT: Language Switcher and Hamburger (Always visible) */}
          <div className='flex shrink-0 items-center gap-1 md:gap-2'>
            {/* Language Pill */}
            <button
              type='button'
              data-a11y-underline-control
              aria-label={lang === 'mal' ? 'Switch to English' : 'Switch to Malayalam'}
              onClick={langToggle}
              className='flex cursor-pointer items-center overflow-hidden rounded-full border border-gray-200 bg-white p-[2px] md:p-1 shadow-sm'
            >
              <div
                className={`flex h-5 w-5 md:h-7 md:w-7 items-center justify-center rounded-full text-[10px] md:text-xs font-bold transition-colors ${lang == null || lang == 'en' ? 'bg-[#0f2c59] text-white' : 'bg-transparent text-gray-500 hover:text-gray-800'
                  }`}
              >
                E
              </div>
              <div
                className={`flex h-5 w-5 md:h-7 md:w-7 items-center justify-center rounded-full text-[10px] md:text-xs font-bold transition-colors ${lang == 'mal' ? 'bg-[#0f2c59] text-white' : 'bg-transparent text-gray-500 hover:text-gray-800'
                  }`}
              >
                മ
              </div>
            </button>

            {/* Mobile hamburger */}
            <svg
              xmlns='http://www.w3.org/2000/svg'
              onClick={() => toggleDropdown()}
              className='h-7 w-7 md:h-8 md:w-8 cursor-pointer text-[#0f2c59] transition-transform hover:scale-105'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              {showDropdown ? (
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M6 18L18 6M6 6l12 12' />
              ) : (
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h16M4 18h7' />
              )}
            </svg>
          </div>
        </div>

        {/** Mobile Dropdown */}
        <MobileDropdown
          nav={nav}
          search={search}
          setSearch={setSearch}
          showDropdown={showDropdown}
          selectDropdown={selectDropdown}
          submitSearch={submitSearch}
          selectedOption={selectedOption}
          lang={lang}
        />
      </nav>
    </>
  )
}

export default Navbar
