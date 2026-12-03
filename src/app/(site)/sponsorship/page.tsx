import Image from 'next/image';
import Icon from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import EnquiryForm from '@/components/forms/EnquiryForm';
import { PageHero, SectionHead, StatStrip } from '@/components/blocks';
import { pageMeta, graph, breadcrumbNode } from '@/lib/seo';
import { sponsorships } from '@/lib/content';
import { stats, partners, contacts, telHref } from '@/lib/site';
import heroImg from '@/assets/bangladesh-2026/inauguration.webp';
import brandImg from '@/assets/bangladesh-2026/booth.webp';

export const metadata = pageMeta({
  title: 'Sponsorship & Partnerships | Bangladesh Wood International Expo Next Edition',
  description: 'Sponsor Bangladesh Wood Expo Next Edition: title, platinum and gold partnerships, badge branding, seminars, visitor bags and venue branding at Dhaka venue.',
  path: '/sponsorship',
});

export default function Sponsorship() {
  const crumbs = [{ name: 'Sponsorship', path: '/sponsorship' }];
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(crumbs))} />
      <PageHero seed={81} eyebrow="Partner with Bangladesh Wood" title={<>Lead the conversation, <em>not just the aisle.</em></>} lead="Sponsorship puts your brand on every badge, banner, email and stage of Bangladesh’s wood-industry week." crumbs={crumbs} image={heroImg}>
        <a className="btn btn--copper" href="#enquire">Discuss sponsorship<Icon name="arrow" className="arrow" /></a>
      </PageHero>

    
    

      <section className="section" id="enquire">
        <div className="container form-layout">
          <div className="form-card">
            <p className="eyebrow">Sponsorship enquiry</p>
            <h2 className="h-md" style={{ margin: '14px 0 26px' }}>Tell us what you’d like to achieve.</h2>
            <EnquiryForm topic="sponsorship" />
          </div>
         
        </div>
      </section>
    </>
  );
}
