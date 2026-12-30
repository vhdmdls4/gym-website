import { ChevronDown } from 'lucide-react'
import { Accordion } from 'radix-ui'

export const questions = [
  {
    question: 'I have never lifted before. Where do I start?',
    answer:
      'Every membership includes a free fitness assessment. A coach checks how you move, shows you the main lifts and suggests your first four weeks.'
  },
  {
    question: 'Can I cancel or change my plan?',
    answer:
      'Monthly plans can be cancelled or changed at any time and stay active until the end of the paid month. Yearly plans can move up to a higher plan at any point.'
  },
  {
    question: 'Do I need to book classes?',
    answer:
      'Classes are first come, first served. Premium members can book in advance.'
  },
  {
    question: 'When can I train?',
    answer:
      'Basic and Plus members train during staffed hours, listed at the end of this page. Premium members have 24/7 access.'
  },
  {
    question: 'What is the minimum age?',
    answer: 'You can join from the age of 16.'
  }
]

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-white">
      <div className="container-page grid gap-x-16 gap-y-8 py-16 lg:grid-cols-[1fr_1.6fr] lg:py-28">
        <h2 id="faq-title" className="text-[clamp(2rem,4.6vw,3.75rem)] display">
          Before you join
        </h2>
        <Accordion.Root type="single" collapsible>
          {questions.map(({ question, answer }) => (
            <Accordion.Item
              key={question}
              value={question}
              className="border-b-2 border-rubber first:border-t-2"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-bold sm:text-xl">
                  {question}
                  <ChevronDown
                    aria-hidden="true"
                    className="shrink-0 transition-transform group-data-[state=open]:rotate-180"
                  />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content>
                <p className="max-w-prose pb-6 text-lg">{answer}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  )
}
