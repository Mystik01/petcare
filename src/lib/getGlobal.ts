import configPromise from '@payload-config'
import { getPayload } from 'payload'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getGlobal(slug: string): Promise<any> {
  const payload = await getPayload({ config: configPromise })
  // Cast slug since Payload types require a literal union; at runtime this is valid
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return payload.findGlobal({ slug: slug as any })
}
