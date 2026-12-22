<script lang="ts">
	import BlogPost from '$lib/components/BlogPost.svelte';
	import BlogP from '$lib/components/BlogP.svelte';
	import BlogH2 from '$lib/components/BlogH2.svelte';
	import BlogH3 from '$lib/components/BlogH3.svelte';
	import BlogQuote from '$lib/components/BlogQuote.svelte';
	import BlogLesson from '$lib/components/BlogLesson.svelte';
	import BlogLink from '$lib/components/BlogLink.svelte';
	import meta from '$lib/posts/team-project-notes.json';
	import RepoSplit from './RepoSplit.svelte';
	import OntologyScope from './OntologyScope.svelte';
	import BottleneckShift from './BottleneckShift.svelte';

	const takeaways = [
		// One per lesson, in the same order and with the same titles as the BlogLesson callouts below.
		{ lead: 'Always start with a customer.', rest: "The product you end up building doesn't have to be the product you started with." },
		{ lead: 'Start with the problem from a business perspective, not a technical one.', rest: 'Technical validation is not business validation.' },
		{ lead: 'Complexity has to be earned.', rest: "Don't build for imaginary future requirements." },
		{ lead: "Don't confuse friendship with commitment.", rest: 'Commitment is demonstrated through action. Words and enthusiasm are not enough.' },
		{ lead: 'Processes should serve the team, not the other way around.', rest: "Don't introduce unnecessary ceremonies and administrative overhead." },
		{ lead: 'Give developers ownership, not just tickets.', rest: 'Context and autonomy are more valuable than isolated ticket execution.' },
		{ lead: "A PM doesn't need to have all the answers.", rest: 'Learn to trust your team.' },
		{ lead: "AI doesn't eliminate engineering bottlenecks. It moves them.", rest: 'Code generation is becoming cheaper; verification and integration are increasingly important.' },
		{ lead: "Don't let technical ambition overshadow the actual problem.", rest: 'Sometimes a simpler representation is enough.' },
		{ lead: 'Know when to stop.', rest: 'Not every project needs to become a company.' }
	];
</script>

<BlogPost {...meta}>
	<p class="text-foreground/85 my-4 text-lg leading-relaxed italic">
		What nine months of building Nomox taught me about product development, engineering, and leading a team of friends.
	</p>

	<BlogP>I am not going to focus on the software itself, but rather on the journey it took us through.</BlogP>

	<BlogP>For the past nine months, I have been working with a team of four other friends on a project called <BlogLink href="https://get-nomox.com/">Nomox</BlogLink>. What started as a hackathon idea about utilizing data from smart city sensors quickly turned into an attempt at building a semantic context layer on top of organizational data to enable conversational analytics.</BlogP>

	<BlogP>I want this post to serve as a diary of sorts: documenting our journey, acknowledging the mistakes we made, sharing the lessons we learned, and evaluating some of the experiments we ran. Ideally, I would also like to pass this experience on to someone about to start their own project with a small team.</BlogP>

	<BlogP>Please take everything here with a grain of salt. I am looking at the project primarily from the perspective of a project manager and someone who took responsibility for its direction. These are my opinions, shaped by my own experiences, and they certainly do not represent the views of everyone on the team.</BlogP>

	<BlogP>I also don't believe there is much value in blindly following someone else's advice. The best way to learn something is to try it, make mistakes, and figure out why it didn't work. And that's exactly what we did.</BlogP>

	<BlogH2>1. Setting the stage: from hackathon to product ambition</BlogH2>

	<BlogP>The whole story started during the Open Data Hackathon 2025 in Olomouc. We finished third and managed to win two special prizes: one for the best utilization of sensor data and another for the best business potential.</BlogP>

	<BlogP>That was enough to motivate us to pursue the idea further.</BlogP>

	<BlogP>The initial project focused on combining live sensor data with open data from Czech data catalogs and making the resulting information accessible through a dedicated city portal. We initially targeted the city of Olomouc.</BlogP>

	<BlogP>However, we quickly ran into a problem. The models were hallucinating too much. They had access to the data, but they didn't actually understand what the data represented. We were essentially giving an LLM a collection of datasets without providing it with the necessary semantic context.</BlogP>

	<BlogP>We initially wanted to target the B2G sector, but eventually made a complete 180-degree turn and started exploring the idea of building a semantic layer instead.</BlogP>

	<BlogP>This was a major shift in the product vision. We moved away from a relatively specific smart city application towards something much more generic: a semantic context layer that could help organizations make sense of their own data.</BlogP>

	<BlogP>Looking back, this was the first major lesson.</BlogP>

	<BlogLesson number={0} title="Always start with a customer.">Even if they don't perfectly fit the product you initially imagine building, they can become your design partner. Eventually, you have to accept that the product you end up building may not be the same as the one you envisioned at the beginning. Better to succeed with a different product than spend years trying to save a vision you were unwilling to change.</BlogLesson>

	<BlogP>We didn't really follow this advice ourselves.</BlogP>

	<BlogP>We had some B2G contacts from the initial hackathon, but we didn't utilize them properly. Instead, we started building a proof of concept without having a clear design partner.</BlogP>

	<BlogP>Then came our second hackathon, organized by KBC and Engeto in Brno. We finished third again, this time presenting an enhanced version of our PoC with an onboarding agent.</BlogP>

	<BlogP>The feedback was encouraging. Both senior and junior developers seemed genuinely interested in what we were building. This was the moment we started considering turning the project into an actual startup.</BlogP>

	<BlogP>There was just one problem.</BlogP>

	<BlogP>We had a technical definition of the problem we were trying to solve, but we couldn't clearly articulate the business outcomes. We knew what the technology could do, but not exactly why someone would pay for it.</BlogP>

	<BlogP>We spent another couple of months experimenting with the PoC before eventually deciding to start from scratch.</BlogP>

	<BlogLesson number={1} title="Start with the problem from a business perspective, not a technical one.">Nobody pays you for having cool technology. They pay you for solving problems. Being able to demonstrate that your technology works is not the same as demonstrating that someone needs it.</BlogLesson>

	<BlogH2>2. Starting from scratch</BlogH2>

	<BlogP>The original system wasn't written in a particularly maintainable or extensible way. We also had a much clearer idea of what we wanted the product to become.</BlogP>

	<BlogP>So we decided to start over.</BlogP>

	<BlogP>We knew our team performed well under pressure, and we had a rough architecture in mind. We therefore organized a day-long mini hackathon to get the new codebase going.</BlogP>

	<BlogP>Multiple pizzas were consumed, multiple Cokes were drunk, and a considerable amount of code was produced.</BlogP>

	<BlogP>What we didn't have were any established engineering standards.</BlogP>

	<BlogP>We also managed to ignore a couple of fundamental principles of software engineering.</BlogP>

	<BlogP>First, we split what should have been a monolithic repository into multiple repositories for separate microservices. We definitely didn't need microservices at that point.</BlogP>

	<BlogP>This decision introduced unnecessary complexity into almost every aspect of development. Our coding agents didn't have a complete view of the codebase, coordinating changes across repositories was difficult, and getting the entire stack running locally became unnecessarily complicated.</BlogP>

	<RepoSplit />

	<BlogP>Second, we ignored Gall's Law.</BlogP>

	<BlogQuote>A complex system that works is invariably found to have evolved from a simple system that worked.</BlogQuote>

	<BlogP>We were trying to design a complex system before we even had a simple one working.</BlogP>

	<BlogP>The result? We produced a ton of code during the kickoff hackathon, but it took us approximately a month to get the first end-to-end pipeline working.</BlogP>

	<BlogP>A rather humbling experience.</BlogP>

	<BlogLesson number={2} title="Complexity has to be earned.">Don't introduce architectural complexity just because you anticipate needing it in the future. Start with something simple that works, establish clear boundaries, and let the architecture evolve as the requirements become clearer.</BlogLesson>

	<BlogP>This also taught us something about Conway's Law, which states that organizations tend to design systems that mirror their communication structures.</BlogP>

	<BlogP>We initially designed our architecture without giving much thought to how the team would actually work together. In retrospect, our architecture and our organizational structure should have evolved together.</BlogP>

	<BlogH2>3. Managing a team of friends</BlogH2>

	<BlogP>This deserves its own section because it was probably one of the hardest parts of the entire experience.</BlogP>

	<BlogP>I took on the role of project manager and, to some extent, product owner. We were five university students, three of whom (including me at the time) had part-time jobs or internships.</BlogP>

	<BlogP>Our schedules were unpredictable, our availability varied considerably, and we were all working on the project alongside other commitments.</BlogP>

	<BlogP>But the biggest challenge wasn't scheduling.</BlogP>

	<BlogP>It was accountability.</BlogP>

	<BlogP>We didn't have traditional employment relationships. Nobody was receiving a salary, and there was no contractual obligation to deliver a certain amount of work. We were friends who decided to build something together.</BlogP>

	<BlogP>Before committing to the project, just before our second hackathon, I sat down with each member individually. I wanted to make sure everyone understood that this was more than just another university project to me.</BlogP>

	<BlogP>Everyone assured me they were fully committed.</BlogP>

	<BlogP>Looking back, those conversations didn't mean nearly as much as I thought they did.</BlogP>

	<BlogP><strong class="text-foreground font-semibold">Words mean very little without corresponding actions. Commitment is demonstrated through consistency, ownership, and the willingness to show up when things get difficult.</strong></BlogP>

	<BlogP>Some members simply weren't as convinced about the direction we were taking. And that's completely understandable. People have different priorities, ambitions, and expectations.</BlogP>

	<BlogP>However, a temporary struggle to contribute is one thing. A lasting difference in how much the project matters to each person is another, and it wears down the whole team's motivation.</BlogP>

	<BlogP>You cannot build a startup with people who don't share the same level of commitment. At some point, you have to address the situation rather than hoping it will resolve itself.</BlogP>

	<BlogH3>The friendship problem</BlogH3>

	<BlogP>Maintaining friendships while simultaneously trying to manage people was extremely difficult.</BlogP>

	<BlogP>You cannot simply switch the manager mask on and off. If you have to confront a friend about their lack of commitment, that conversation doesn't magically disappear when you meet them outside the project.</BlogP>

	<BlogP>It definitely changed some of our relationships, and I regret that.</BlogP>

	<BlogP>I don't think this is a particularly sustainable way to build a company in the long run. I'm actually glad that we ended the business side of things approximately two months ago, before these tensions could develop further.</BlogP>

	<BlogLesson number={3} title="Don't confuse friendship with commitment.">You can be great friends and still have completely different expectations about a project. Establish those expectations early, but understand that only actions will tell you whether everyone is genuinely committed.</BlogLesson>

	<BlogH2>4. Project management: less process, more ownership</BlogH2>

	<BlogP>We were all excited about being agile, moving quickly, and adopting what we considered industry-standard development practices.</BlogP>

	<BlogP>That enthusiasm didn't last particularly long.</BlogP>

	<BlogP>Because we wanted to understand how much time everyone was spending on the project, we introduced time tracking through Clockify.</BlogP>

	<BlogP>We thought it would help us estimate tickets using T-shirt sizing and eventually make our development process more predictable.</BlogP>

	<BlogP>It didn't.</BlogP>

	<BlogP>Instead, it introduced another layer of administrative complexity without providing much actionable information.</BlogP>

	<BlogP>We were spending time tracking time, estimating work, and maintaining processes that weren't particularly useful given the nature of our team.</BlogP>

	<BlogP>The problem was that we were trying to apply processes designed for a more traditional development environment to a team of five students with highly unpredictable schedules.</BlogP>

	<BlogLesson number={4} title="Processes should serve the team, not the other way around.">Don't introduce ceremonies and administrative overhead just because they're considered industry standard. Every process should have a clear purpose and provide some tangible value.</BlogLesson>

	<BlogP>Eventually, we settled on weekly synchronization meetings and tracking our work through Plane, an open-source project management tool.</BlogP>

	<BlogP>That was enough for us.</BlogP>

	<BlogP>We maintained visibility into ongoing work without spending too much time managing the management process.</BlogP>

	<BlogH3>From ticket execution to domain ownership</BlogH3>

	<BlogP>There is another aspect of project management that changed my perspective considerably.</BlogP>

	<BlogP>Initially, I thought developers should receive well-defined tickets, implement them, and move on to the next task.</BlogP>

	<BlogP>As the project evolved, I started thinking differently.</BlogP>

	<BlogP>I believe we should strive to give developers ownership of entire domains or services rather than assigning them isolated tickets.</BlogP>

	<BlogP>Someone responsible for a domain should understand its business context, architecture, and requirements. They should be able to communicate with stakeholders, make technical decisions, and ideally take responsibility for delivering entire features or epics.</BlogP>

	<BlogP>This becomes particularly important in the era of agentic development.</BlogP>

	<BlogP>When the cost of producing code decreases, blindly assigning tickets and expecting developers to execute them becomes less valuable.</BlogP>

	<BlogP>We should be moving developers closer to the business rather than treating them as an execution layer separated from it.</BlogP>

	<BlogLesson number={5} title="Give developers ownership, not just tickets.">When code is cheap to produce, executing isolated tickets is worth less. Give people a whole domain and the context to make decisions in it, and bring them closer to the business.</BlogLesson>

	<BlogP>This also changes the role of a project manager. Instead of acting as a translation layer between stakeholders and developers, the PM should increasingly focus on coordination, prioritization, and removing obstacles.</BlogP>

	<BlogP>I would also argue that traditional ticket estimation becomes less meaningful in this environment. It can still help with planning and identifying uncertainty, but pretending that we can accurately estimate the implementation effort of increasingly agent-driven tasks is often pointless.</BlogP>

	<BlogP>The goal should be to give people enough context and ownership to make good decisions independently.</BlogP>

	<BlogH2>5. Writing specifications without real stakeholders</BlogH2>

	<BlogP>This was another area where I made some mistakes.</BlogP>

	<BlogP>I initially spent considerable time defining what the product should look like, writing specifications, and thinking through features we might need in the future.</BlogP>

	<BlogP>The problem was that we didn't have real stakeholders involved in the process.</BlogP>

	<BlogP>We were essentially defining a product based on our own assumptions.</BlogP>

	<BlogP>The result was a specification that was technically quite comprehensive but increasingly generic. We were trying to build something that could theoretically solve many different problems without having a concrete customer whose problem we were actually solving.</BlogP>

	<BlogP>This also led to considerable overscoping.</BlogP>

	<BlogP>I was planning things like Kubernetes deployments, SOC 2 compliance, and various performance metrics without having a customer who would actually require any of them.</BlogP>

	<BlogP>We also pitched to companies such as Apify and Seznam. They confirmed that the underlying problem we were trying to solve was real, but they ultimately pursued their own approaches.</BlogP>

	<BlogP>And that's an important distinction.</BlogP>

	<BlogP>Someone acknowledging that a problem exists doesn't mean they want your solution.</BlogP>

	<BlogP>I think this is one of the fundamental differences between building custom software and building a product.</BlogP>

	<BlogP>A product needs to be generic enough to serve multiple customers, but that doesn't mean you should build it generically from the beginning. You still need concrete use cases, real feedback, and a way to prioritize competing requirements.</BlogP>

	<BlogP>Without stakeholders, prioritization becomes guesswork.</BlogP>

	<BlogH2>6. Learning to lead rather than control</BlogH2>

	<BlogP>One of my biggest personal challenges was learning to trust other developers.</BlogP>

	<BlogP>Development was my domain. I had a fairly strong opinion about how things should be implemented, how the architecture should look, and what I considered good engineering.</BlogP>

	<BlogP>As a result, I definitely micromanaged at times.</BlogP>

	<BlogP>I initially believed that a good project manager should always be two steps ahead of everyone else. I wanted to anticipate problems, have solutions ready, and make sure everyone knew exactly what needed to happen next.</BlogP>

	<BlogP>In reality, I learned that a great PM needs to be proactive but also highly reactive to change.</BlogP>

	<BlogP>You cannot anticipate everything, and trying to do so often creates unnecessary control.</BlogP>

	<BlogP>As the codebase grew and people became more familiar with their respective domains, I gradually learned to let them make decisions themselves.</BlogP>

	<BlogP>This wasn't always easy. Sometimes I disagreed with the direction someone wanted to take, but I had to recognize that my way wasn't necessarily the best way.</BlogP>

	<BlogP>I also learned when to simply let other people speak.</BlogP>

	<BlogP>I sometimes entered discussions convinced that I already understood the problem better than everyone else. My friend Anna, our architect and a brilliant person, was particularly good at challenging that attitude. She usually managed to explain things rationally, and I learned quite a lot from those conversations.</BlogP>

	<BlogLesson number={6} title="A PM doesn't need to have all the answers.">Your job is not to be the smartest person in every room. It's to create an environment where the people with the relevant expertise can make good decisions and take responsibility for them.</BlogLesson>

	<BlogH2>7. The startup experience beyond development</BlogH2>

	<BlogP>Nomox wasn't just a university project or an engineering experiment. We also tried to understand how to turn it into an actual business.</BlogP>

	<BlogP>We pitched at three events, including events involving investors such as Tensor Ventures and Purple Ventures, as well as Ynovate Festival.</BlogP>

	<BlogP>Nothing directly materialized from these pitches.</BlogP>

	<BlogP>However, thanks to our first hackathon, we managed to secure a spot in the ICOK accelerator. We were commuting from Prague to Olomouc every week for mentoring sessions.</BlogP>

	<BlogP>This also meant quite a few late-night journeys back to Prague. Coming back around midnight after a long day in Olomouc became something of a recurring experience. On one occasion, I had to catch a long-distance bus and didn't arrive back in Prague until around 2 AM.</BlogP>

	<BlogP>Definitely not the most glamorous part of trying to build a startup alongside university and work.</BlogP>

	<BlogP>I don't want to go too deeply into the business lessons here, as I think they deserve a separate article. But the experience was valuable even though we didn't end up turning Nomox into the company we initially envisioned.</BlogP>

	<BlogH2>8. The evolution of our development workflow</BlogH2>

	<BlogP>One of the most interesting aspects of Nomox was how much our development workflow changed over time.</BlogP>

	<BlogP>We started with a fairly conventional approach to software development, but gradually moved towards a much more agent-driven environment.</BlogP>

	<BlogP>We experimented with sandboxing, Pi agents, infrastructure automation, and different ways of orchestrating multiple coding agents.</BlogP>

	<BlogP>At some point, we realized that the way we were developing software had fundamentally changed.</BlogP>

	<BlogP>We could push features much faster than we could review and integrate them.</BlogP>

	<BlogP>At times, we had ten or more open pull requests across the team. Code generation was no longer our primary bottleneck. Code reviews and integration were.</BlogP>

	<BottleneckShift />

	<BlogP>This forced us to rethink our entire development loop.</BlogP>

	<BlogP>We experimented with different approaches to testing, review, and merging.</BlogP>

	<BlogP>Test-driven development is often presented as an ideal approach, and I still believe in its principles. But AI-generated tests introduce an interesting problem: they can end up testing the implementation rather than the actual business requirements.</BlogP>

	<BlogP>An agent can generate tests that perfectly validate its own assumptions about how a feature should work. That doesn't necessarily mean the feature behaves correctly from the user's perspective.</BlogP>

	<BlogP>The distinction between testing implementation and testing behavior becomes especially important when the implementation itself is generated by an agent.</BlogP>

	<BlogP>We also started paying much more attention to merge management. Merge trains and tools such as Mergify became important parts of our workflow because simply having multiple agents or developers produce code quickly doesn't help if integrating that code becomes a bottleneck.</BlogP>

	<BlogP>I think this is one of the most interesting lessons from the project:</BlogP>

	<BlogLesson number={7} title="AI doesn't eliminate engineering bottlenecks. It moves them.">When generating code becomes cheap, the value of engineering judgment, verification, architectural consistency, and integration increases.</BlogLesson>

	<BlogP>We spent roughly three weeks designing and refining our development loop. It deserves a much deeper discussion, so I'll leave the loop itself and the technical details for a separate article.</BlogP>

	<BlogH2>9. The ontology that never quite became an ontology</BlogH2>

	<BlogP>One of our original ambitions was to build a formal ontology underneath the system.</BlogP>

	<BlogP>The idea was to have a structured semantic representation of organizational data that could be used for verification and provide a foundation for more advanced reasoning.</BlogP>

	<BlogP>We wanted to go beyond simply linking datasets together. We were trying to build something that could formally represent the meaning of data assets and the relationships between them.</BlogP>

	<BlogP>In practice, we ended up building something considerably simpler: a knowledge graph of data assets linked together through metadata and relationships.</BlogP>

	<BlogP>We never really got to the point of having a formal ontology or a comprehensive system behind it.</BlogP>

	<BlogP>Eventually, we also moved away from the graph representation towards a more basic relational representation.</BlogP>

	<OntologyScope />

	<BlogP>Looking back, I think our original ambition was simply too high given the problem we were trying to solve and the resources we had available.</BlogP>

	<BlogP>We were trying to tackle a problem that is being approached by much larger companies, such as Palantir, without fully appreciating the amount of work and domain knowledge required to build such a foundation.</BlogP>

	<BlogP>This wasn't necessarily a bad technical experiment. It helped us understand the problem better and recognize that we didn't need to solve all of it to make progress.</BlogP>

	<BlogLesson number={8} title="Don't let technical ambition overshadow the actual problem.">Sometimes a simpler representation is enough. Building a sophisticated semantic foundation only makes sense if the use cases actually require it.</BlogLesson>

	<BlogH2>10. Knowing when to stop</BlogH2>

	<BlogP>Approximately two months ago, we decided to stop pursuing the startup side of Nomox.</BlogP>

	<BlogP>It wasn't a sudden decision. The team's motivation had reached an all-time low, and we had already spent a considerable amount of time going down dead ends, changing direction, and rebuilding parts of the system.</BlogP>

	<BlogP>At the same time, the project required a lot of time and energy. Some members had started new jobs, and I had also moved on to a new role.</BlogP>

	<BlogP>It became increasingly difficult to justify the amount of time we were putting into the project, especially given that we still didn't have a validated business model or a committed customer.</BlogP>

	<BlogP>Eventually, we agreed that it was best to end the startup attempt and focus on formally completing the university project.</BlogP>

	<BlogP>We are planning to finish the project in January 2027.</BlogP>

	<BlogP>I think this was the right decision. Continuing just because we had already invested nine months into it wouldn't have made much sense.</BlogP>

	<BlogLesson number={9} title="Know when to stop.">Knowing when to stop pursuing an idea is just as important as having the motivation to start working on it in the first place. It's something I underestimated at the beginning.</BlogLesson>

	<BlogH2>11. Final takeaways</BlogH2>

	<BlogP>If I had to summarize the experience into a handful of principles, these would be my biggest takeaways:</BlogP>

	<ol start={0} class="not-prose divide-border border-border my-8 divide-y border-y">
		{#each takeaways as takeaway, i}
			<li class="flex gap-5 py-4">
				<a
					href="#lesson-{i}"
					aria-label="Go to lesson {i}"
					class="text-muted-foreground hover:text-foreground w-6 flex-shrink-0 pt-0.5 text-sm font-semibold tabular-nums transition-colors"
				>
					#{i}
				</a>
				<p class="text-foreground/85 text-base leading-relaxed">
					<strong class="text-foreground font-semibold">{takeaway.lead}</strong>
					{takeaway.rest}
				</p>
			</li>
		{/each}
	</ol>

	<BlogP>Most importantly, I don't regret doing it.</BlogP>

	<BlogP>We made plenty of mistakes, spent time on things that ultimately didn't matter, and sometimes made decisions that were difficult to reverse. But we also built something that we can be proud of, learned an incredible amount, and experienced what it actually means to take responsibility for a product and a team.</BlogP>

	<BlogP>It is easy to read about startups, software architecture, project management, and leadership. It is considerably harder to put those ideas into practice when four people are depending on you to make things work.</BlogP>

	<BlogP>And that's probably the most valuable thing I took away from Nomox.</BlogP>

	<BlogP><strong class="text-foreground font-semibold">You can read all the books and follow all the best practices you want. Eventually, you have to build something, make decisions, and live with the consequences.</strong></BlogP>
</BlogPost>
