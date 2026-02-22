import React from 'react'
import CocktailList from '../components/CocktailList'
import SearchForm from '../components/SearchForm'
import { fetchCocktails } from '../store/slices/cocktailsSlice'
import { useAppDispatch, useAppSelector } from '../store/hooks'

export default function Home() {
  const dispatch = useAppDispatch()
  const { searchTerm } = useAppSelector(
    (state) => state.cocktails
  )

  React.useEffect(() => {
    console.log('searchTerm:', searchTerm)
    const term = searchTerm.trim() || 'a'
    dispatch(fetchCocktails(term))
  }, [dispatch, searchTerm])

  return (
    <main>
      <SearchForm />
      <CocktailList />
    </main>
  )
}