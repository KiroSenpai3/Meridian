import { renderToString } from 'react-dom/server'
import App from './App'
import { PathContext } from './router'
export { meta } from './meta'
export { SITE_URL } from './config'
export { TAGLINE } from './data'
export const render = (path: string) => renderToString(<PathContext.Provider value={{ path, go: () => {} }}><App /></PathContext.Provider>)
