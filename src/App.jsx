import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import { routeConfig } from './routes'

export default function App() {
  return (
    <Layout>
      <Routes>
        {routeConfig.map(({ path, component: Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
      </Routes>
    </Layout>
  )
}
