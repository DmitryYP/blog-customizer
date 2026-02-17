import styles from './styles/index.module.scss';
import { Article } from './components/article/Article';
import {
	ArticleParamsForm,
	FormInterface,
} from './components/article-params-form/ArticleParamsForm';
import { defaultArticleState } from './constants/articleProps';
import { CSSProperties, useState } from 'react';

export const App = () => {
	const defaultValues: FormInterface = {
		fontFamily: defaultArticleState.fontFamilyOption,
		fontSize: defaultArticleState.fontSizeOption,
		fontColor: defaultArticleState.fontColor,
		backgroundColor: defaultArticleState.backgroundColor,
		contentWidth: defaultArticleState.contentWidth,
	};
	const [appliedValues, setAppliedValues] =
		useState<FormInterface>(defaultValues); // для сохранения изменений
	return (
		<main
			className={styles.main}
			style={
				{
					'--font-family': appliedValues.fontFamily.value,
					'--font-size': appliedValues.fontSize.value,
					'--font-color': appliedValues.fontColor.value,
					'--container-width': appliedValues.contentWidth.value,
					'--bg-color': appliedValues.backgroundColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm values={appliedValues} onApply={setAppliedValues} />
			<Article />
		</main>
	);
};
