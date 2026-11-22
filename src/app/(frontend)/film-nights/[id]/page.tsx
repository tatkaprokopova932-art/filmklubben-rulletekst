import { getPayload } from 'payload'
import config from '@payload-config'
import { RichText } from '@payloadcms/richtext-lexical/react'
import RegistrationForm from '@/components/RegistrationForm'


type Props = {
  params: Promise<{ id: string }>
}

export default async function FilmNightDetailsPage({ params }: Props) {
  const { id } = await params

  const payload = await getPayload({ config })

  const filmNight = await payload.findByID({
    collection: 'film-nights',
    id: Number(id),
  })

  return (
    <main>
      {filmNight.image && typeof filmNight.image !== 'number' && filmNight.image.url && (
        <img src={filmNight.image.url} alt={filmNight.image.alt || filmNight.title} width={400} />
      )}

      <h1>{filmNight.title}</h1>

      {filmNight.description && <RichText data={filmNight.description} />}

      <p>{filmNight.location}</p>

      <p>
        {new Date(filmNight.eventDate).toLocaleString('en-GB', {
          timeZone: 'Europe/Oslo',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })}
      </p>

<RegistrationForm />

    </main>
  )
}
