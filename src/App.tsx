import { BrowserRouter, Route, Routes } from "react-router";
import PageComponents from "./pages/page-component";
import LayoutMain from "./pages/layout-main";
import PageMain from "./pages/page-main";

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<LayoutMain />}>
					<Route
						index
						element={<PageMain />}
					/>
					<Route
						path='/componentes'
						element={<PageComponents />}
					/>
				</Route>
			</Routes>
		</BrowserRouter>
	);
}
