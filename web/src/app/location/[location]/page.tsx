import { Metadata } from 'next';
import Link from 'next/link';
import { supabase, RemoteJob, mapJobRow, isAuthenticJobRow, JOB_LIST_COLUMNS } from '@/lib/supabase';
import { Briefcase, MapPin, ArrowRight, ArrowLeft, Globe } from 'lucide-react';

interface Props {
  params: { location: string };
}

export const dynamic = 'force-dynamic';
export const revalidate = 3600;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locName = decodeURIComponent(params.location).replace(/-/g, ' ');
  const formattedLoc = locName
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  const canonicalUrl = `https://remotejobshq.online/location/${encodeURIComponent(params.location.toLowerCase())}`;

  return {
    title: `Remote Jobs in ${formattedLoc} (Work From Anywhere) | Remote Jobs HQ`,
    description: `Discover verified high-paying remote jobs hiring in ${formattedLoc}. 100% location-independent career opportunities with leading international employers.`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `Remote Jobs in ${formattedLoc} - Remote Jobs HQ`,
      description: `Browse verified remote jobs available for candidates in ${formattedLoc}.`,
      url: canonicalUrl,
      type: 'website',
    },
  };
}

export default async function LocationPage({ params }: Props) {
  const rawLoc = decodeURIComponent(params.location).replace(/-/g, ' ');
  const formattedLoc = rawLoc
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  let query = supabase
    .from('job_postings')
    .select('*', { count: 'exact' })
    .eq('status', 'active')
    .eq('is_ai_rewritten', true);

  if (
    rawLoc.toLowerCase() === 'worldwide' ||
    rawLoc.toLowerCase() === 'anywhere' ||
    rawLoc.toLowerCase() === 'remote anywhere'
  ) {
    query = query.or('location.ilike.%worldwide%,location.ilike.%anywhere%,location.is.null');
  } else {
    query = query.ilike('location', `%${rawLoc}%`);
  }

  const { data: rawJobs, count } = await query
    .order('posted_timestamp', { ascending: false, nullsFirst: false })
    .limit(50);

  const jobs: RemoteJob[] = (rawJobs || []).filter(isAuthenticJobRow).map(mapJobRow);
  const totalLocationCount = typeof count === 'number' && count > 0 ? count : jobs.length;
  const canonicalUrl = `https://remotejobshq.online/location/${encodeURIComponent(params.location.toLowerCase())}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Remote Jobs in ${formattedLoc}`,
    description: `Browse verified remote work opportunities hiring in ${formattedLoc}.`,
    url: canonicalUrl,
    itemListElement: jobs.slice(0, 30).map((job, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: `${job.title} at ${job.company}`,
      url: `https://remotejobshq.online/jobs/${job.slug || encodeURIComponent(job.id)}`,
    })),
  };

  const breadcrumbsJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://remotejobshq.online',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Locations',
        item: 'https://remotejobshq.online/all-jobs',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${formattedLoc} Remote Jobs`,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <div className="container" style={{ paddingBottom: '5rem' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />

      <div style={{ margin: '2rem 0 1rem 0' }}>
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--text-muted)',
            fontSize: '0.9rem',
          }}
        >
          <ArrowLeft size={16} /> Back to homepage
        </Link>
      </div>

      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: '1.25rem',
          padding: '2.5rem',
          marginBottom: '2.5rem',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(56, 189, 248, 0.15)',
            color: '#38BDF8',
            padding: '0.3rem 0.8rem',
            borderRadius: '9999px',
            fontSize: '0.85rem',
            fontWeight: 700,
            marginBottom: '0.75rem',
          }}
        >
          <Globe size={14} /> Global Remote Hiring Hub
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.75rem' }}>
          Remote Jobs in {formattedLoc}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.08rem', maxWidth: '750px', lineHeight: '1.6' }}>
          Explore verified companies hiring remote professionals eligible to work from {formattedLoc}. Roles include direct full-time Employer of Record (EOR) positions and international contractor agreements.
        </p>
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <span
            style={{
              background: 'rgba(56, 189, 248, 0.14)',
              color: '#38BDF8',
              padding: '0.35rem 0.85rem',
              borderRadius: '9999px',
              fontSize: '0.85rem',
              fontWeight: 700,
            }}
          >
            {totalLocationCount.toLocaleString()} Total Verified Positions in {formattedLoc}
          </span>
          <span style={{ color: 'var(--text-subtle)', fontSize: '0.85rem' }}>
            • Showing {jobs.length} of {totalLocationCount.toLocaleString()} open roles
          </span>
        </div>
      </div>

      <div className="jobs-grid">
        {jobs.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '4rem 1rem',
              background: 'var(--bg-card)',
              borderRadius: '1rem',
            }}
          >
            <Briefcase size={48} color="var(--text-subtle)" style={{ marginBottom: '1rem' }} />
            <h3>No jobs exclusively tagged with &quot;{formattedLoc}&quot; right now</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Most remote positions are open Worldwide (100% Anywhere). Browse all active global roles below.
            </p>
            <Link href="/all-jobs" className="btn-primary" style={{ marginTop: '1.5rem' }}>
              Browse All Worldwide Remote Jobs
            </Link>
          </div>
        ) : (
          jobs.map((job) => (
            <Link key={job.id} href={`/jobs/${job.slug || encodeURIComponent(job.id)}`} className="job-card">
              <div className="job-info-left">
                <div className="company-logo">
                  {job.company_logo ? (
                    <img
                      src={job.company_logo}
                      alt={job.company}
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                  ) : (
                    job.company.charAt(0).toUpperCase()
                  )}
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600 }}>
                    {job.company}
                  </span>
                  <div className="job-title">{job.title}</div>
                  <div className="job-meta">
                    <span className="job-meta-item">
                      <MapPin size={14} color="#38BDF8" /> {job.location || 'Worldwide (100% Remote)'}
                    </span>
                    {job.salary && <span className="tag salary-tag">💰 {job.salary}</span>}
                  </div>
                </div>
              </div>
              <span className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                View Role <ArrowRight size={14} />
              </span>
            </Link>
          ))
        )}
      </div>

      {totalLocationCount > jobs.length && (
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link href="/all-jobs" className="btn-primary" style={{ padding: '0.85rem 2rem', fontSize: '1rem' }}>
            Explore All Verified Positions in Directory <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}
