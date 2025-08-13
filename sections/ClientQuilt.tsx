import clsx from 'clsx'
import { SanityImage } from 'components/SanityImage'
import Container from 'components/Structure/Container'
import Marquee from 'react-fast-marquee'
import { Client, ClientsSectionSettings } from 'types/common'

function ClientItem({ client, isMarquee = false }: { client: Client; isMarquee?: boolean }) {
  let { logoSize } = client
  const baseSize = 100
  if (logoSize == undefined) logoSize = baseSize

  return (
    <div
      className={`flex justify-center items-center aspect-square [&>figure]:flex-1 ${isMarquee ? 'w-32' : 'max-w-[98px] lg:max-w-[110px] border'}`}
    >
      <SanityImage
        asset={client.logo}
        alt={client.logo?.alt || client.title}
        className="size-full object-contain"
        maxWidth={180}
        style={{
          width: `${logoSize}%`,
          margin: 'auto',
        }}
      />
    </div>
  )
}

function ClientGrid({ clients }: { clients: Client[] }) {
  return (
    <div className="w-full max-w-264.5 mx-auto grid grid-cols-3 gap-x-4 gap-y-3.5 md:grid-cols-4 lg:grid-cols-6 lg:gap-x-6 lg:gap-y-0">
      {clients.map((client, index) => (
        <div key={index} className="flex justify-center items-center">
          <ClientItem client={client} />
        </div>
      ))}
    </div>
  )
}

function ClientMarquee({ clients }: { clients: Client[] }) {
  return (
    <Marquee autoFill>
      {clients.map((client, index) => (
        <div key={index} className="ml-10">
          <ClientItem client={client} isMarquee />
        </div>
      ))}
    </Marquee>
  )
}

export default function ClientQuilt(props: ClientsSectionSettings) {
  const { title, layout, clients } = props

  return (
    <section
      className={clsx(
        'w-full py-10 bg-cream overflow-hidden lg:pt-20 lg:pb-15',
        layout === 'grid' ? 'px-8 md:px-6.5' : 'px-0'
      )}
    >
      <h2 className="h4 mb-6 text-dark-green text-center lg:mb-4">{title}</h2>
      {layout === 'grid' ? <ClientGrid clients={clients} /> : <ClientMarquee clients={clients} />}
    </section>
  )
}
