import Badge from "../components/badge";
import Button from "../components/button";
import ButtonIcon from "../components/button-icon";
import Card from "../components/card";
import Container from "../components/container";
import Icon from "../components/icon";
import InputCheckbox from "../components/input-checkbox";
import InputText from "../components/input-text";
import Skeleton from "../components/skeleton";
import Text from "../components/text";

import TrashIcon from "../assets/icons/trash.svg?react";
import PencilIcon from "../assets/icons/pencil.svg?react";
import XIcon from "../assets/icons/x.svg?react";
import CheckIcon from "../assets/icons/check.svg?react";
import PlusIcon from "../assets/icons/plus.svg?react";
import SpinnerIcon from "../assets/icons/spinner.svg?react";

export default function PageComponents() {
	return (
		<Container>
			<div className='grid gap-10'>
				<div className='flex flex-col'>
					<Text>Hello World!</Text>
					<Text
						variant={"body-md-bold"}
						className='text-pink-base'
					>
						Hello World!
					</Text>
					<Text
						variant={"body-sm-bold"}
						className='text-green-base'
					>
						Hello World!
					</Text>
					<Text>Levar o dog para passear</Text>
				</div>

				<div className='flex gap-1'>
					<Icon
						svg={TrashIcon}
						className='fill-green-base'
					/>
					<Icon svg={PencilIcon} />
					<Icon svg={PlusIcon} />
					<Icon svg={XIcon} />
					<Icon svg={CheckIcon} />
					<Icon
						svg={SpinnerIcon}
						animate
					/>
				</div>

				<div className='flex gap-1'>
					<Badge variant={"secondary"}>5</Badge>
					<Badge variant={"primary"}>2 de 5</Badge>
					<Badge
						variant={"primary"}
						loading
					>
						5
					</Badge>
				</div>

				<div className='flex flex-col'>
					<Button
						icon={PlusIcon}
						variant={"primary"}
					>
						Nova tarefa
					</Button>
				</div>

				<div className='flex gap-1'>
					<ButtonIcon icon={TrashIcon} />
					<ButtonIcon
						icon={TrashIcon}
						variant={"secondary"}
					/>
					<ButtonIcon
						icon={TrashIcon}
						variant={"tertiary"}
					/>
					<ButtonIcon
						icon={TrashIcon}
						loading
					/>
				</div>

				<div>
					<InputText />
				</div>

				<div>
					<InputCheckbox />
					<InputCheckbox loading />
				</div>

				<div>
					<Card size={"md"}>Olá mundo!</Card>
				</div>

				<div>
					<Skeleton className='h-6' />
					<Skeleton className='h-6' />
					<Skeleton className='w-96 h-6' />
				</div>
			</div>
		</Container>
	);
}
