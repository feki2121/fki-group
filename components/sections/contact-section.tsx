import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Field,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { siteConfig } from '@/lib/site-config'

const projectTypes = [
  { value: 'web', label: 'Développement Web' },
  { value: 'desktop', label: 'Développement Desktop' },
  { value: 'mobile', label: 'Développement Mobile' },
  { value: 'custom', label: 'Développement sur mesure' },
  { value: 'other', label: 'Autre projet informatique' },
]

export function ContactSection() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-inner">
        <div className="contact-heading">
          <p className="contact-eyebrow">Entrons en contact</p>
          <h2 id="contact-title">Vous avez un projet informatique ?</h2>
          <p className="contact-subtitle">
            Parlons de vos besoins et trouvons ensemble la solution adaptée à votre entreprise.
          </p>
          <ul className="contact-details" aria-label="Coordonnées de FKI GROUP">
            <li><Phone aria-hidden="true" size={19} /><span>{siteConfig.contact.phone}</span></li>
            <li><MessageCircle aria-hidden="true" size={19} /><span>{siteConfig.contact.whatsapp}</span></li>
            <li><Mail aria-hidden="true" size={19} /><span>{siteConfig.contact.email}</span></li>
            <li><MapPin aria-hidden="true" size={19} /><span>{siteConfig.contact.location}</span></li>
          </ul>
        </div>

        <Card className="contact-form-shell">
          <CardHeader className="contact-form-header">
            <p>Formulaire de contact</p>
            <CardTitle>Parlons de votre demande</CardTitle>
          </CardHeader>
          <CardContent className="contact-form-content">
          <form className="contact-form" aria-describedby="contact-form-note">
            <FieldGroup className="contact-fields-grid">
              <Field>
                <FieldLabel htmlFor="contact-name">Nom complet</FieldLabel>
                <Input id="contact-name" name="name" autoComplete="name" placeholder="Votre nom" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="contact-company">Entreprise</FieldLabel>
                <Input id="contact-company" name="company" autoComplete="organization" placeholder="Nom de votre entreprise" />
              </Field>
              <Field>
                <FieldLabel htmlFor="contact-phone">Téléphone</FieldLabel>
                <Input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="Votre numéro de téléphone" />
              </Field>
              <Field>
                <FieldLabel htmlFor="contact-email">Email</FieldLabel>
                <Input id="contact-email" name="email" type="email" autoComplete="email" placeholder="vous@entreprise.tn" required />
              </Field>
              <Field className="contact-field-full">
                <FieldLabel htmlFor="contact-project-type">Type de projet</FieldLabel>
                <Select items={projectTypes} name="projectType" required>
                  <SelectTrigger id="contact-project-type" className="contact-select-trigger" aria-label="Type de projet">
                    <SelectValue placeholder="Sélectionnez un type de projet" />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false} side="bottom" align="start">
                    <SelectGroup>
                      {projectTypes.map((projectType) => (
                        <SelectItem key={projectType.value} value={projectType.value}>{projectType.label}</SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <Field className="contact-field-full">
                <FieldLabel htmlFor="contact-message">Message</FieldLabel>
                <Textarea id="contact-message" name="message" rows={5} placeholder="Décrivez votre projet et vos besoins" required />
              </Field>
            </FieldGroup>
            <Button className="contact-submit" type="submit" disabled>
              Envoyer ma demande <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Button>
            <p id="contact-form-note" className="contact-form-note">
              L’envoi sera activé dès que le service de réception des demandes sera configuré.
            </p>
          </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
