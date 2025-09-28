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
} from 'src/constants/articleProps';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';

export type FormInterface = {
	fontFamily: OptionType;
	fontSize: OptionType;
	fontColor: OptionType;
	backgroundColor: OptionType;
	contentWidth: OptionType;
};

type ArticleParamsFormProps = {
	isOpen: boolean;
	onToggle: () => void;
	onChange: (key: keyof FormInterface, value: OptionType) => void;
	values: FormInterface;
	sidebarRef: React.RefObject<HTMLElement>;
	onApply: () => void;
	onReset: () => void;
};

export const ArticleParamsForm = (props: ArticleParamsFormProps) => {
	return (
		<>
			<ArrowButton isOpen={props.isOpen} onClick={props.onToggle} />
			<aside
				ref={props.sidebarRef}
				className={clsx(styles.container, {
					[styles.container_open]: props.isOpen,
				})}>
				<form
					className={styles.form}
					onSubmit={(e) => {
						e.preventDefault();
						props.onApply();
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
						onChange={(option) => props.onChange('fontFamily', option)}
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
						onChange={(option) => props.onChange('fontSize', option)}
					/>
					<Select
						title='Цвет шрифта'
						options={fontColors}
						selected={
							fontColors.find(
								(opt) => opt.value === props.values.fontColor.value
							) || null
						}
						onChange={(option) => props.onChange('fontColor', option)}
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
						onChange={(option) => props.onChange('backgroundColor', option)}
					/>
					<Select
						title='Ширина контента'
						options={contentWidthArr}
						selected={
							contentWidthArr.find(
								(opt) => opt.value === props.values.contentWidth.value
							) || null
						}
						onChange={(option) => props.onChange('contentWidth', option)}
					/>
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' type='clear' onClick={props.onReset} />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
