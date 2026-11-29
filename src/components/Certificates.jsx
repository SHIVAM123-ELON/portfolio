import { motion } from 'framer-motion'
import { Award, ExternalLink, FileBadge, FileText } from 'lucide-react'
import certificates from '../data/certificates'

function CertificateCard({ certificate, index }) {
  const isImage = certificate.previewType === 'image' && certificate.previewUrl

  return (
    <motion.article
      className="certificate-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      viewport={{ once: true }}
    >
      <div className="certificate-preview">
        {isImage ? (
          <img src={certificate.previewUrl} alt={`${certificate.title} certificate`} loading="lazy" />
        ) : (
          <div className="certificate-document" aria-hidden="true">
            <FileBadge size={38} />
            <span>{certificate.previewType === 'pdf' ? 'PDF CERTIFICATE' : 'CERTIFICATE'}</span>
          </div>
        )}
      </div>
      <div className="certificate-info">
        <h3>{certificate.title}</h3>
        <p>{certificate.issuer}</p>
        {certificate.issueDate && <span className="certificate-date">{certificate.issueDate}</span>}
        {certificate.credentialId && <span className="certificate-id">Credential ID: {certificate.credentialId}</span>}
        <div className="certificate-actions">
          {certificate.fileUrl && (
            <a className="button primary" href={certificate.fileUrl} target="_blank" rel="noreferrer">
              View Certificate <ExternalLink size={15} />
            </a>
          )}
          {certificate.verificationUrl && (
            <a className="certificate-verify" href={certificate.verificationUrl} target="_blank" rel="noreferrer">
              Verify credential
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Certificates() {
  return (
    <section id="certificates" className="section certificates-section">
      <div className="container">
        <div className="section-heading split">
          <div>
            <span>05 / CERTIFICATES</span>
            <h2>My <em>Certifications</em></h2>
          </div>
          <p>Continuous learning and professional growth through certifications and achievements.</p>
        </div>

        {certificates.length > 0 ? (
          <div className="certificates-grid">
            {certificates.map((certificate, index) => (
              <CertificateCard key={certificate.id || certificate.title} certificate={certificate} index={index} />
            ))}
          </div>
        ) : (
          <div className="certificates-empty">
            <div className="certificate-empty-icon"><Award size={28} /></div>
            <div>
              <h3>No certificates added yet</h3>
              <p>Certificates will appear here once they are added.</p>
            </div>
            <FileText className="certificate-empty-mark" size={22} aria-hidden="true" />
          </div>
        )}
      </div>
    </section>
  )
}
