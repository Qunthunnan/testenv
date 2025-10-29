import Dropdown from "./components/Dropdown";
import { Option } from "./components/Option";
import "./App.css";

function App() {
	return (
		<>
			<Dropdown
				onChange={(e) => {
					console.log(e?.value);
				}}
			>
				<Option value="1">text</Option>
				<Option value="2">text2</Option>
				<Option value="3">text3</Option>
			</Dropdown>
		</>
	);
}

export default App;
