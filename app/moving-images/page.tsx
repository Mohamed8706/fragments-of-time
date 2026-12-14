import Portfolio from '../../src/portfolio'
import { pageTitles } from '../../src/content'

export const metadata = { title: pageTitles.movingImages }

export default function Page() {
  return <Portfolio path="/moving-images" />
}
