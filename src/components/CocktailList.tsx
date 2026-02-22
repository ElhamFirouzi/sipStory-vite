import { useSelector } from 'react-redux'
import type { RootState } from '../store'
import Cocktail from './Cocktail'
import Loading from './Loading'

export default function CocktailList() {
  const { cocktails, loading } = useSelector(
    (state: RootState) => state.cocktails
  )

  if (loading) return <Loading />

  if (cocktails.length < 1) {
    return <h2 className='section-title'>no cocktails matched</h2>
  }

  return (
    <section className='section'>
      <h2 className='section-title'>cocktails</h2>
      <div className='cocktails-center'>
        {cocktails.map(item => (
          <Cocktail key={item.id} {...item} />
        ))}
      </div>
    </section>
  )
}