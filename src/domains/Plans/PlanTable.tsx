import { Check, Minus } from 'lucide-react'
import { features, plans } from './planData'

export function PlanTable() {
  return (
    <table className="w-full border-collapse text-sm sm:text-base">
      <caption className="sr-only">Features included in each plan</caption>
      <thead>
        <tr className="border-b-2 border-rubber">
          <th scope="col" className="py-3 text-left">
            Feature
          </th>
          {plans.map(({ id, name }) => (
            <th
              key={id}
              scope="col"
              className="w-[19%] px-1 py-3 text-center sm:w-1/5"
            >
              {name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {features.map(({ name, includedIn }) => (
          <tr key={name} className="border-b border-line">
            <th scope="row" className="py-3 pr-2 text-left font-medium">
              {name}
            </th>
            {plans.map(({ id }) => (
              <td key={id} className="py-3 text-center">
                {includedIn.includes(id) ? (
                  <>
                    <Check
                      aria-hidden="true"
                      strokeWidth={3}
                      className="mx-auto size-5 text-plate-green"
                    />
                    <span className="sr-only">Included</span>
                  </>
                ) : (
                  <>
                    <Minus
                      aria-hidden="true"
                      className="mx-auto size-5 text-steel"
                    />
                    <span className="sr-only">Not included</span>
                  </>
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
