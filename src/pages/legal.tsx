import '../App.css';
import { Link } from 'react-router-dom';

const Shell = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <main className='page legal'>
    <header className='nav'>
      <Link className='brand' to='/'>BeerPassport</Link>
      <Link className='navCta' to='/'>Get the app</Link>
    </header>
    <h1>{title}</h1>
    <p className='updated'>Last updated: December 30, 2026</p>
    {children}
    <footer className='footer'>
      <Link to='/privacy'>Privacy Policy</Link><span className='dot'>·</span>
      <Link to='/terms'>Terms of Use</Link><span className='dot'>·</span>
      <Link to='/delete-account'>Delete Account</Link>
    </footer>
  </main>
);

export const Privacy = () => (
  <Shell title='Privacy Policy'>
    <p>BeerPassport is operated by Frank Pizzella, an individual developer based in New York, United States. This policy explains what data BeerPassport collects, why, and the choices you have. BeerPassport is intended only for people who are at least 21 years old, or the legal drinking age where they live if higher.</p>
    <h2>Data we collect</h2>
    <ul>
      <li><strong>Account data:</strong> username, display name, email address, age or date-of-birth information you provide for age eligibility, profile visibility setting, and avatar choice.</li>
      <li><strong>Activity data:</strong> beers you mark as tried or liked, collections and badges, friends and follow requests, and notifications.</li>
      <li><strong>Location data:</strong> BeerPassport may collect approximate or precise location only if you grant permission, to support location-based features. You can revoke location permission at any time in your device settings.</li>
      <li><strong>Technical data:</strong> device and app information, diagnostics, crash reports, and usage analytics needed to operate and improve the app.</li>
      <li><strong>Sign-in data:</strong> if you sign in with Apple or Google, we receive the identifiers and profile information those providers share with us under your settings with them.</li>
    </ul>
    <h2>How we use data</h2>
    <p>We use data to operate your account and passport, show collections and badges, enable social features you choose, send notifications you enable, maintain security, fix bugs, understand aggregate usage, and, if offered, provide beer recommendations. Recommendations may be generated with the help of artificial intelligence and may be inaccurate or unsuitable for you. Always use your own judgment.</p>
    <h2>Sharing</h2>
    <p>We do not sell your personal data. We share data only with service providers that help operate BeerPassport, such as hosting, authentication, analytics, and crash-reporting providers, and only as needed for those services. Information you make public in the app, such as a public profile, username, avatar, and activity you choose to share, may be visible to other users. Private accounts limit visibility according to the app privacy settings, but no system is perfectly secure.</p>
    <h2>Retention and deletion</h2>
    <p>We keep account data while your account is active. You can delete your account in the app under Account settings. Deletion removes your account record and associated personal data, except information we must retain for legal, security, fraud-prevention, or backup purposes, which is deleted or de-identified when no longer required. See our <Link to='/delete-account'>Delete Account</Link> page.</p>
    <h2>Your choices and rights</h2>
    <p>You may access, correct, or delete your data through the app, revoke device permissions such as location and notifications in device settings, and request help through the support contact on our App Store listing. Depending on where you live, you may have additional rights under laws such as the California Consumer Privacy Act or the GDPR. We will honor applicable rights requests as required by law.</p>
    <h2>Children and age eligibility</h2>
    <p>BeerPassport is not intended for anyone under 21, or under the legal drinking age where they live if higher. We do not knowingly collect data from people below that age. If you believe someone underage has provided data, contact us through the support contact on our App Store listing so we can delete it.</p>
    <h2>AI and artwork</h2>
    <p>BeerPassport is developed with the help of AI tools, and some artwork in the app and on this site was produced by us using AI tools. AI-generated content and recommendations may contain errors. Product names and trademarks belong to their respective owners; BeerPassport is not affiliated with or endorsed by any brewery unless expressly stated.</p>
    <h2>Changes</h2>
    <p>We may update this policy. Material changes will be reflected by updating the date above and, where appropriate, notice in the app.</p>
  </Shell>
);

export const Terms = () => (
  <Shell title='Terms of Use'>
    <p>These terms govern your use of BeerPassport, operated by Frank Pizzella, an individual developer. By using BeerPassport, you agree to these terms. If you do not agree, do not use the app or this site.</p>
    <h2>Age requirement and responsible drinking</h2>
    <p>You must be at least 21 years old, or the legal drinking age where you live if higher, to use BeerPassport. BeerPassport is an informational and social tracking tool. It does not sell alcohol. Please drink responsibly, never drink and drive, and comply with all alcohol laws where you live. Nothing in BeerPassport is medical, health, or safety advice, and nothing encourages excessive or underage drinking.</p>
    <h2>Your account</h2>
    <p>You are responsible for your account, your credentials, and activity under your account. Provide accurate information, including age eligibility. Do not impersonate others, harass other users, post unlawful content, attempt to access other users data without authorization, scrape or overload the service, or misuse BeerPassport in any way that harms others or the service. We may suspend or terminate accounts that violate these terms.</p>
    <h2>Content and recommendations</h2>
    <p>Beer, brewery, style, and collection information may be incomplete or inaccurate, including alcohol content, availability, and descriptions. Verify important information with the producer or seller. Recommendations, including any AI-generated recommendations, are suggestions only and may be wrong or unsuitable. You are solely responsible for your decisions about buying and consuming alcohol.</p>
    <h2>Intellectual property</h2>
    <p>BeerPassport, its design, and its original artwork, including artwork produced by us using AI tools, are owned by the operator or its licensors. Brewery, beer, and brand names and marks belong to their respective owners and are used for identification only. No affiliation or endorsement is implied. You retain rights in content you submit, and you grant us a license to host and display it as needed to operate the service.</p>
    <h2>Availability and changes</h2>
    <p>BeerPassport is provided as available and may change, be interrupted, or be discontinued at any time. Features may be added or removed. We may update these terms; continued use after an update means you accept the updated terms.</p>
    <h2>Disclaimer and limitation of liability</h2>
    <p>To the fullest extent permitted by law, BeerPassport is provided as is and as available, without warranties of any kind, express or implied, including fitness for a particular purpose and non-infringement. To the fullest extent permitted by law, the operator will not be liable for indirect, incidental, special, consequential, or punitive damages, or for loss of data, profits, or goodwill, arising from your use of BeerPassport. Nothing in these terms limits liability that cannot be limited by law.</p>
    <h2>Governing law</h2>
    <p>These terms are governed by the laws of the State of New York, without regard to conflict-of-law rules, except where consumer protection law where you live requires otherwise.</p>
  </Shell>
);

export const DeleteAccount = () => (
  <Shell title='Delete Your Account'>
    <p>You can delete your BeerPassport account at any time in the app: open <strong>Account</strong>, choose <strong>Delete account</strong>, and confirm. Deletion removes your account record and associated personal data, except information we must retain for legal, security, fraud-prevention, or backup purposes, which is deleted or de-identified when no longer required.</p>
    <p>If you cannot access the app, contact us through the support contact on our App Store listing and we will help verify and process your deletion request.</p>
    <p>Deleting your account is permanent and cannot be undone. Your passport, collections progress, badges, and social connections will be removed.</p>
  </Shell>
);
