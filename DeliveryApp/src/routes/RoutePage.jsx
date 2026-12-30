import {Routes, Route} from 'react-router-dom'
import InstructionPage from '../pages/InstructionPage';
import ResultPage from '../pages/ResultPage';
import SearchPage from '../pages/SearchPage';
import HubPage from '../pages/HubPage';
import ListMakerPage from '../pages/ListMakerPage';
import PastDeliveryPage from '../pages/PastDeliveryPage';
import AddClientPage from '../pages/AddClientPage';
function AppRoutes(props) {
return (
<Routes>
{/* index matches on default/home URL: / */}


<Route path="/instruction" element={<InstructionPage />} />
<Route path="/result" element={<ResultPage />} />
<Route path="/searchpage" element={<SearchPage />} />
<Route path="/" element={<HubPage />} />
<Route path="/listmaker" element={<ListMakerPage />} />
<Route path="/past" element={<PastDeliveryPage/>} />
<Route path="/add" element={<AddClientPage/>} />
</Routes>
)
}
export default AppRoutes;
// Name this file AppRoutes.jsx and store in new folder 'routes'