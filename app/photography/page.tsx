import Portfolio from '../../src/portfolio'
import { pageTitles } from '../../src/content'

export const metadata = { title: pageTitles.photography }

export default function Page() {
  return <Portfolio path="/photography" />
}
