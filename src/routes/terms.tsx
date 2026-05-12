import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions | Sensevai" },
      { name: "description", content: "Sensevai Terms and Conditions - Please read these terms carefully before using our industrial IoT platform." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <section className="relative overflow-hidden bg-hero border-b border-border/50">
        <div className="absolute inset-0 bg-grid opacity-30 mask-fade-b" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Terms and <span className="text-gradient">Conditions</span></h1>
          <p className="mt-4 text-muted-foreground">Last updated: May 11, 2026</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 prose prose-invert prose-primary max-w-none">
        <div className="space-y-12 text-muted-foreground leading-relaxed">
          <div>
            <p>Please read these terms and conditions carefully before using Our Service.</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Interpretation and Definitions</h2>
            <h3 className="text-xl font-semibold text-foreground mb-3">Interpretation</h3>
            <p>The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.</p>
            
            <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Definitions</h3>
            <p className="mb-4">For the purposes of these Terms and Conditions:</p>
            <ul className="list-disc pl-6 space-y-4">
              <li><strong>Affiliate</strong> means an entity that controls, is controlled by, or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.</li>
              <li><strong>Country</strong> refers to: California, United States</li>
              <li><strong>Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in these Terms and Conditions) refers to sensevai.</li>
              <li><strong>Device</strong> means any device that can access the Service such as a computer, a cell phone or a digital tablet.</li>
              <li><strong>Service</strong> refers to the Website.</li>
              <li><strong>Terms and Conditions</strong> (also referred to as "Terms") means these Terms and Conditions, including any documents expressly incorporated by reference, which govern Your access to and use of the Service and form the entire agreement between You and the Company regarding the Service.</li>
              <li><strong>Third-Party Social Media Service</strong> means any services or content (including data, information, products or services) provided by a third party that is displayed, included, made available, or linked to through the Service.</li>
              <li><strong>Website</strong> refers to sensevai, accessible from <a href="https://sensevai.com" className="text-primary hover:underline">https://sensevai.com</a></li>
              <li><strong>You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Acknowledgment</h2>
            <p>These are the Terms and Conditions governing the use of this Service and the agreement between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.</p>
            <p className="mt-4">Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.</p>
            <p className="mt-4">By accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree with any part of these Terms and Conditions then You may not access the Service.</p>
            <p className="mt-4">You represent that you are over the age of 18. The Company does not permit those under 18 to use the Service.</p>
            <p className="mt-4">Your access to and use of the Service is also subject to Our Privacy Policy, which describes how We collect, use, and disclose personal information. Please read Our Privacy Policy carefully before using Our Service.</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Links to Other Websites</h2>
            <p>Our Service may contain links to third-party websites or services that are not owned or controlled by the Company.</p>
            <p className="mt-4">The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third-party websites or services. You further acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods or services available on or through any such websites or services.</p>
            <p className="mt-4">We strongly advise You to read the terms and conditions and privacy policies of any third-party websites or services that You visit.</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Termination</h2>
            <p>We may terminate or suspend Your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if You breach these Terms and Conditions.</p>
            <p className="mt-4">Upon termination, Your right to use the Service will cease immediately.</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Limitation of Liability</h2>
            <p>Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers under any provision of these Terms and Your exclusive remedy for all of the foregoing shall be limited to the amount actually paid by You through the Service or 100 USD if You haven't purchased anything through the Service.</p>
            <p className="mt-4">To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever (including, but not limited to, damages for loss of profits, loss of data or other information, for business interruption, for personal injury, loss of privacy arising out of or in any way related to the use of or inability to use the Service, third-party software and/or third-party hardware used with the Service, or otherwise in connection with any provision of these Terms), even if the Company or any supplier has been advised of the possibility of such damages and even if the remedy fails of its essential purpose.</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">"AS IS" and "AS AVAILABLE" Disclaimer</h2>
            <p>The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of any kind. To the maximum extent permitted under applicable law, the Company, on its own behalf and on behalf of its Affiliates and its and their respective licensors and service providers, expressly disclaims all warranties, whether express, implied, statutory or otherwise, with respect to the Service, including all implied warranties of merchantability, fitness for a particular purpose, title and non-infringement, and warranties that may arise out of course of dealing, course of performance, usage or trade practice.</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Governing Law</h2>
            <p>The laws of the Country, excluding its conflicts of law rules, shall govern these Terms and Your use of the Service. Your use of the Application may also be subject to other local, state, national, or international laws.</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Contact Us</h2>
            <p>If you have any questions about these Terms and Conditions, You can contact us:</p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>By email: <span className="text-foreground">support@sensevai.com</span></li>
              <li>By visiting this page on our website: <Link to="/contact" className="text-primary hover:underline">https://sensevai.com/contact</Link></li>
              <li>By phone: <span className="text-foreground">+1 212 977 2121</span></li>
              <li>By mail: <span className="text-foreground">1221 Wilshire Blvd, Los Angeles, CA 90017, United States</span></li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
