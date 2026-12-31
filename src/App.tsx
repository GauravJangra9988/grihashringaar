import { SiteHeader } from '@/components/site-header';
import { Hero } from '@/components/home/hero';
import { Collection } from '@/components/home/collection';
import { HowItWorks } from '@/components/home/how-it-works';
import { Questions } from '@/components/home/questions';
import { SiteFooter } from '@/components/site-footer';

export default function App() {
	return (
		<>
			<SiteHeader />
			<main>
				<Hero />
				<Collection />
				<HowItWorks />
				<Questions />
			</main>
			<SiteFooter />
		</>
	);
}
