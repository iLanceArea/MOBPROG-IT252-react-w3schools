import LegacyBadge from './components/LegacyBadge';
import withLogger from './hoc/withLogger';
import './styles/variables.scss';

const LoggedBadge = withLogger(LegacyBadge, 'LegacyBadge');

export default function App() {
  return <LoggedBadge />;
}
