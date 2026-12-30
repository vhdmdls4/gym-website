import type { PlanSelection } from '../Plans/planData'
import type { JoinFormValues } from './joinSchema'

export type MembershipRequest = JoinFormValues & PlanSelection

/**
 * Simulates the request: this project has no back end, so nothing is sent or
 * stored. Replace the body of this function to connect a real service.
 */
export async function submitMembership(
  _request: MembershipRequest
): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 600))
}
