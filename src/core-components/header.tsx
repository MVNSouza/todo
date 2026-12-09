import Logo from "../assets/images/Logo.svg?react";
import Container from "../components/container";

export default function Header() {
	return (
		<Container className='mt-4 md:mt-20'>
			<Logo className='h-9 md:h-12' />{" "}
		</Container>
	);
}
