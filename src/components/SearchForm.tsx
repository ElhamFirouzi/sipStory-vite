import { useDispatch } from 'react-redux'
import { setSearchTerm, fetchCocktails } from '../store/slices/cocktailsSlice'
import type { AppDispatch } from '../store'
import React from 'react'

export default function SearchForm() {
  const dispatch = useDispatch<AppDispatch>()
  const searchValue = React.useRef<HTMLInputElement>(null)

  function searchCocktail() {
    const value = searchValue.current?.value || ''
    dispatch(setSearchTerm(value))
    dispatch(fetchCocktails(value))
  }

  return (
    <section className='section'>
      <form className='search-form'>
        <div className='form-control'>
          <label>search your favorite cocktail</label>
          <input
            ref={searchValue}
            onChange={searchCocktail}
          />
        </div>
      </form>
    </section>
  )
}

