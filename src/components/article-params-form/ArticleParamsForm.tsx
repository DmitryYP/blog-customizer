import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import clsx from 'clsx';
import styles from './ArticleParamsForm.module.scss';

import {
	fontFamilyOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	fontSizeOptions,
	OptionType,
	defaultArticleState,
} from 'src/constants/articleProps';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';
import { useEffect, useRef, useState } from 'react';

export type FormInterface = {
	fontFamily: OptionType;
	fontSize: OptionType;
	fontColor: OptionType;
	backgroundColor: OptionType;
	contentWidth: OptionType;
};

type ArticleParamsFormProps = {
	values: FormInterface;
	onApply: (values: FormInterface) => void;
};

export const ArticleParamsForm = (props: ArticleParamsFormProps) => {
	const initialValues: FormInterface = {
		fontFamily: defaultArticleState.fontFamilyOption,
		fontSize: defaultArticleState.fontSizeOption,
		fontColor: defaultArticleState.fontColor,
		backgroundColor: defaultArticleState.backgroundColor,
		contentWidth: defaultArticleState.contentWidth,
	};
	const [values, setValues] = useState<FormInterface>(initialValues); // для работы с формой
	const [isSidebarOpen, setIsSidebarOpen] = useState(false); // начальное состояние сайдбара
	const sidebarRef = useRef<HTMLElement | null>(null); //ссылка на сайдбар
	const toggleSidebar = () => {
		// функция для открытия/закрытия сайдбара
		setIsSidebarOpen((prev) => !prev);
	};
	useEffect(() => {
		if (!isSidebarOpen) return;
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
		props.onApply(values);
	};

	const handleReset = () => {
		// функция обработчик для onReset(сброс значений и возврат к дефолтным)
		setValues(initialValues);
	};
	return (
		<>
			<ArrowButton isOpen={isSidebarOpen} onClick={toggleSidebar} />
			<aside
				ref={sidebarRef}
				className={clsx(styles.container, {
					[styles.container_open]: isSidebarOpen,
				})}>
				<form
					className={styles.form}
					onSubmit={(e) => {
						e.preventDefault();
						handleApply();
					}}>
					<h2 className={styles.title}>Задайте параметры</h2>
					<Select
						title='Шрифт'
						options={fontFamilyOptions}
						selected={
							fontFamilyOptions.find(
								(opt) => opt.value === props.values.fontFamily.value
							) || null
						}
						onChange={(option) => handleChange('fontFamily', option)}
					/>
					<RadioGroup
						title='Размер шрифта'
						name='fontFamily'
						options={fontSizeOptions}
						selected={
							fontSizeOptions.find(
								(opt) => opt.value === props.values.fontSize.value
							) || fontSizeOptions[0]
						}
						onChange={(option) => handleChange('fontSize', option)}
					/>
					<Select
						title='Цвет шрифта'
						options={fontColors}
						selected={
							fontColors.find(
								(opt) => opt.value === props.values.fontColor.value
							) || null
						}
						onChange={(option) => handleChange('fontColor', option)}
					/>
					<Separator />
					<Select
						title='Цвет фона'
						options={backgroundColors}
						selected={
							backgroundColors.find(
								(opt) => opt.value === props.values.backgroundColor.value
							) || null
						}
						onChange={(option) => handleChange('backgroundColor', option)}
					/>
					<Select
						title='Ширина контента'
						options={contentWidthArr}
						selected={
							contentWidthArr.find(
								(opt) => opt.value === props.values.contentWidth.value
							) || null
						}
						onChange={(option) => handleChange('contentWidth', option)}
					/>
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' type='clear' onClick={handleReset} />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
