import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Intro from './Intro';
import Footer from './Footer';


const header = {
    heading:"Terms And Conditions",
    para:"GrowPath InfoTech Private Limited....",
    showBtn : false,
}

const TermsAndConditions = () => {
  const [lastUpdated, setLastUpdated] = useState('');

  useEffect(() => {
    const today = new Date();
    setLastUpdated(today.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }));
  }, []);

  return (
    <div className="bg-slate-50 text-slate-800 antialiased font-sans">
     <Navbar/>
     <Intro header = {header}/>
      <main className="mx-auto max-w-5xl px-4 py-10">
        <article className="prose prose-slate mx-auto">
          <section>
            <h2>1. Introduction</h2>
            <p>
              These Terms &amp; Conditions ("<strong>Terms</strong>") govern your use of services provided by GrowPathInfoTech Pvt. Ltd., a company incorporated in India ("<strong>GrowPath</strong>", "<strong>we</strong>", "<strong>us</strong>"). By engaging our services or accessing our website, you agree to be bound by these Terms.
            </p>
          </section>
          <section>
            <h2>2. Definitions</h2>
            <ul>
              <li>
                <strong>Client</strong> — the person, company or entity who purchases or uses services from GrowPath.
              </li>
              <li>
                <strong>Services</strong> — software development, web & mobile development, consulting, maintenance, hosting, support and related services provided by GrowPath.
              </li>
              <li>
                <strong>Agreement</strong> — the proposal, SOW (statement of work), purchase order and these Terms together forming the contract between GrowPath and the Client.
              </li>
            </ul>
          </section>
          <section>
            <h2>3. Scope of Services</h2>
            <p>
              GrowPath will provide Services as described in the applicable Agreement or SOW. Any change in scope must be documented and approved in writing through a change order, and may affect pricing and timelines.
            </p>
          </section>
          <section>
            <h2>4. Client Responsibilities</h2>
            <p>
              The Client will provide timely access to personnel, systems, content, and information required for GrowPath to deliver Services. Delays caused by the Client may change timelines and fees.
            </p>
          </section>
          <section>
            <h2>5. Fees & Payment</h2>
            <p>
              Fees, invoicing frequency and payment terms will be set out in the Agreement. Unless stated otherwise, invoices are due within <strong>30 days</strong> of invoice date. Late payments may incur interest at the lesser of 1.5% per month or the maximum permitted by law. All fees are exclusive of taxes; Client is responsible for applicable taxes.
            </p>
          </section>
          <section>
            <h2>6. Intellectual Property</h2>
            <p>
              Unless otherwise agreed in writing, GrowPath retains ownership of pre-existing code, libraries, tools and methodologies ("<strong>Background Technology</strong>"). Upon full payment of invoices for custom deliverables described in the Agreement, GrowPath grants the Client a non-exclusive, worldwide license to use the deliverables for its business operations. Any third-party software used will be subject to its own license terms.
            </p>
          </section>
          <section>
            <h2>7. Confidentiality</h2>
            <p>
              Each party will keep confidential any non-public information received in connection with the Services and will not disclose it except to employees, contractors or advisors who need to know and are bound to confidentiality obligations. Confidential information does not include information which is publicly available or rightfully obtained from a third party.
            </p>
          </section>
          <section>
            <h2>8. Data Protection & Privacy</h2>
            <p>
              Both parties will comply with applicable data protection laws. GrowPath will implement reasonable technical and organizational measures to protect personal data processed on behalf of the Client. The Client is responsible for ensuring it has lawful basis to provide personal data to GrowPath and for any data subject requests unless otherwise agreed.
            </p>
          </section>
          <section>
            <h2>9. Warranties & Disclaimers</h2>
            <p>
              GrowPath warrants that it will perform Services with reasonable skill and care. Except for that warranty, Services are provided "as is" and GrowPath disclaims all other warranties, express or implied, including merchantability, fitness for a particular purpose, and non-infringement.
            </p>
          </section>
          <section>
            <h2>10. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, GrowPath's total liability arising out of or related to these Terms or the Services shall not exceed the fees actually paid by the Client to GrowPath under the relevant Agreement in the prior 12 months. In no event will GrowPath be liable for indirect, incidental, special, consequential, or punitive damages, including lost profits, even if advised of the possibility of such damages.
            </p>
          </section>
          <section>
            <h2>11. Indemnification</h2>
            <p>
              The Client will defend, indemnify and hold GrowPath harmless from any third-party claims arising from Client's content, misuse of Services, or breach of these Terms. GrowPath will defend and indemnify the Client against intellectual property claims arising from GrowPath's original deliverables, provided the Client gives prompt notice and reasonable assistance.
            </p>
          </section>
          <section>
            <h2>12. Term & Termination</h2>
            <p>
              The Agreement remains in effect until completion of the Services unless earlier terminated. Either party may terminate for material breach if the breach is not cured within 30 days of written notice. Termination does not relieve Client of liability for fees due for Services already performed. Upon termination, GrowPath may retain backups as required by law and will return or destroy Client confidential information upon request, subject to any legal retention obligations.
            </p>
          </section>
          <section>
            <h2>13. Support & Maintenance</h2>
            <p>
              Support and maintenance, if included, will be provided according to the terms in the Agreement (SLA, response times, scope). Out-of-scope support will be billed at GrowPath's standard hourly rates.
            </p>
          </section>
          <section>
            <h2>14. Third-Party Services</h2>
            <p>
              If Services require third-party providers (hosting, APIs, plugins), Client must accept and abide by those provider terms. GrowPath is not responsible for third-party service interruptions or changes beyond GrowPath's control.
            </p>
          </section>
          <section>
            <h2>15. Changes to Terms</h2>
            <p>
              GrowPath may revise these Terms from time to time. Material changes will be communicated via email or posted on our website. Continued use of Services after such notice constitutes acceptance of the updated Terms.
            </p>
          </section>
          <section>
            <h2>16. Governing Law & Dispute Resolution</h2>
            <p>
              These Terms are governed by the laws of India. Any dispute arising out of or related to these Terms shall first be attempted to be resolved through good-faith negotiations. If unresolved within 60 days, disputes shall be submitted to binding arbitration or to the competent courts in Delhi, India, subject to the Agreement terms.
            </p>
          </section>
          <section>
            <h2>17. Force Majeure</h2>
            <p>
              Neither party shall be liable for delays or failures caused by events beyond reasonable control (acts of God, natural disasters, pandemics, strikes, governmental actions, interruptions of internet/telecommunications). The affected party shall notify the other and make reasonable efforts to resume performance.
            </p>
          </section>
          <section>
            <h2>18. Assignment</h2>
            <p>
              Neither party may assign its rights or obligations without prior written consent of the other, except that GrowPath may assign to an affiliate or in connection with a sale of substantially all assets related to the Services.
            </p>
          </section>
          <section>
            <h2>19. Entire Agreement</h2>
            <p>
              These Terms together with the applicable Agreement, SOW and any purchase orders constitute the entire agreement between the parties and supersede prior proposals or understandings regarding the Services.
            </p>
          </section>
          <section>
            <h2>20. Notices</h2>
            <p>
              Notices should be sent to the contact details in the Agreement or to:
            </p>
            <address className="not-italic">
              GrowPathInfoTech Pvt. Ltd.
              <br />
              Email: <a href="mailto:Careers@growpathinfotech.com" className="text-indigo-600 hover:underline">Careers@growpathinfotech.com</a>
              <br />
              (Update contact details in the Agreement as needed.)
            </address>
          </section>
          <section>
            <h2>21. Severability</h2>
            <p>
              If any provision of these Terms is held invalid or unenforceable, the remaining provisions remain in full force and effect.
            </p>
          </section>
          <section>
            <h2>22. Contact</h2>
            <p>
              If you have questions about these Terms, please contact us at{' '}
              <a href="https://www.growpathinfotech.com/" target='_blank' className="text-indigo-600 hover:underline">
                https://www.growpathinfotech.com/
              </a>
              .
            </p>
            <p className="mt-8 text-sm text-gray-500 text-right">
            This Privacy Notice was last updated on <span className="font-semibold">{lastUpdated}</span>.
          </p>
          </section>
        </article>
      </main>
     <Footer/>
    </div>
  );
};

export default TermsAndConditions;