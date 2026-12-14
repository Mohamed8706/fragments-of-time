import Portfolio from '../../src/portfolio'
import { pageTitles } from '../../src/content'

export const metadata = { title: pageTitles.about }

export default function Page() {
  return <Portfolio path="/about" />
}
