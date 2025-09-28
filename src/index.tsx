import { createRoot } from 'react-dom/client';
import { StrictMode, CSSProperties, useState, useRef, useEffect } from 'react';
import clsx from 'clsx';

import { Article } from './components/article/Article';
import {
	ArticleParamsForm,
	FormInterface,
} from './components/article-params-form/ArticleParamsForm';
import { defaultArticleState, OptionType } from './constants/articleProps';

import './styles/index.scss';
import styles from './styles/index.module.scss';

const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);

const App = () => {
	const initialValues: FormInterface = {
		fontFamily: defaultArticleState.fontFamilyOption,
		fontSize: defaultArticleState.fontSizeOption,
		fontColor: defaultArticleState.fontColor,
		backgroundColor: defaultArticleState.backgroundColor,
		contentWidth: defaultArticleState.contentWidth,
	};
	const [values, setValues] = useState<FormInterface>(initialValues); // для работы с формой
	const [appliedValues, setAppliedValues] =
		useState<FormInterface>(initialValues); // для сохранения изменений
	const [isSidebarOpen, setIsSidebarOpen] = useState(false); // начальное состояние сайдбара
	const sidebarRef = useRef<HTMLElement | null>(null); //ссылка на сайдбар
	const toggleSidebar = () => {
		// функция для открытия/закрытия сайдбара
		setIsSidebarOpen((prev) => !prev);
	};
	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			// функция для закрытия сайдбара при клике за ним
			if (
				sidebarRef.current &&
				!sidebarRef.current.contains(event.target as Node)
			) {
				setIsSidebarOpen(false);
			}
		}
		document.addEventListener('mousedown', handleClickOutside);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, []);
	const handleChange = (key: keyof FormInterface, value: OptionType) => {
		// функция обработчик для onChange
		setValues((prevValues) => ({
			...prevValues,
			[key]: value,
		}));
	};

	const handleApply = () => {
		// функция обработчик для onApply(примнение изменений)
		setAppliedValues(values);
	};

	const handleReset = () => {
		// функция обработчик для onReset(сброс значений и возврат к дефолтным)
		setValues(initialValues);
	};

	return (
		<main
			className={clsx(styles.main)}
			style={
				{
					'--font-family': appliedValues.fontFamily.value,
					'--font-size': appliedValues.fontSize.value,
					'--font-color': appliedValues.fontColor.value,
					'--container-width': appliedValues.contentWidth.value,
					'--bg-color': appliedValues.backgroundColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm
				isOpen={isSidebarOpen}
				onToggle={toggleSidebar}
				onChange={handleChange}
				values={values}
				sidebarRef={sidebarRef}
				onApply={handleApply}
				onReset={handleReset}
			/>
			<Article />
		</main>
	);
};

root.render(
	<StrictMode>
		<App />
	</StrictMode>
);
