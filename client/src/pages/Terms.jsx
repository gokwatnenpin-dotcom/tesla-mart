import { Link } from "react-router-dom";

const LAST_UPDATED = "November 14, 2026";

export default function Terms() {
  return (
    <div className="container-sm page-enter" style={styles.wrap}>
      <p style={styles.eyebrow}>Legal</p>
      <h1 style={styles.title}>Terms &amp; Conditions</h1>
      <p style={styles.updated}>Last updated: {LAST_UPDATED}</p>

      <div style={styles.intro}>
        <p>
          These Terms &amp; Conditions (“Terms”, “Agreement”) govern your access to and use of
          Tesla Mart, including this website, its storefront, application programming interfaces,
          content, features, and any related services (collectively, the “Website”). The Website is
          operated as a demonstration and educational e-commerce project. By accessing, browsing,
          registering for an account, placing an order, or otherwise using the Website, you agree to
          be bound by these Terms. If you do not agree with any part of these Terms, you must not use
          the Website.
        </p>
      </div>

      <Section title="1. Acceptance of These Terms">
        <p>
          Your use of the Website constitutes your acceptance of these Terms and any additional
          policies, notices, or guidelines that may be published on the Website from time to time.
          These Terms apply to all visitors, users, customers, and others who access or use the
          Website. You represent that you have the legal capacity to enter into this Agreement and
          that you will use the Website in compliance with all applicable laws and regulations.
        </p>
        <p>
          If you are using the Website on behalf of a company, organization, or other legal entity,
          you represent and warrant that you are authorized to bind that entity to these Terms, and
          “you” will refer to both you personally and that entity.
        </p>
      </Section>

      <Section title="2. About Tesla Mart">
        <p>
          Tesla Mart is a demonstration storefront created for learning, portfolio, and software
          development purposes. It is not an official Tesla, Inc. website, store, dealership, or
          service center. Tesla Mart is not affiliated with, endorsed by, sponsored by, or otherwise
          connected to Tesla, Inc. or any of its subsidiaries or affiliates. Any product names,
          trademarks, logos, and brand references are the property of their respective owners and
          are used only for identification and illustrative purposes.
        </p>
        <p>
          Product listings, prices, specifications, images, availability, ratings, reviews, delivery
          estimates, and other storefront information are illustrative only. They do not constitute
          a real offer for sale, a guarantee of availability, or a representation of actual products.
          No real vehicle, charging equipment, energy product, accessory, or apparel item is sold,
          shipped, or delivered through the Website.
        </p>
      </Section>

      <Section title="3. Eligibility">
        <p>
          You must be at least eighteen (18) years of age, or the age of majority in your
          jurisdiction, to create an account or place an order. By using the Website, you represent
          and warrant that you meet these requirements. If you do not meet these requirements, you
          may not use the Website.
        </p>
        <p>
          We may refuse access, suspend accounts, or cancel orders at our sole discretion where we
          believe that use of the Website is unlawful, fraudulent, abusive, or otherwise contrary to
          these Terms.
        </p>
      </Section>

      <Section title="4. Accounts and Security">
        <p>
          To access certain features, you may be required to register an account. You agree to
          provide accurate, current, and complete information and to keep that information up to
          date. You are responsible for maintaining the confidentiality of your account credentials
          and for all activity that occurs under your account.
        </p>
        <p>
          You must notify us immediately if you become aware of any unauthorized use of your
          account or any other breach of security. We are not responsible for any loss or damage
          arising from your failure to protect your credentials, your use of weak passwords, or any
          unauthorized access that results from your own actions or omissions.
        </p>
      </Section>

      <Section title="5. Products, Descriptions, and Availability">
        <p>
          We attempt to present product information accurately; however, the Website is a demo and
          the information may be incomplete, outdated, inaccurate, or entirely fictional. Colors,
          images, dimensions, performance figures, prices, and availability may differ from any
          real product. We do not warrant that product descriptions, images, specifications, or other
          content are accurate, complete, reliable, current, or error-free.
        </p>
        <p>
          All products, inventory levels, and prices are subject to change at any time without
          notice. The display of a product on the Website does not guarantee that it is available.
          We reserve the right to discontinue, modify, or limit any product or service at any time.
        </p>
      </Section>

      <Section title="6. Pricing and Payment">
        <p>
          All prices displayed on the Website are shown for demonstration purposes only and may be
          denominated in U.S. dollars unless otherwise stated. Prices may exclude taxes, shipping,
          handling, duties, and other charges, which may be estimated or displayed for illustration
          only. No real payment is processed through the Website.
        </p>
        <p>
          The checkout flow does not collect, transmit, store, or process real card numbers, bank
          details, cryptocurrency keys, or other financial information. If you enter any such
          information anywhere on the Website, you do so at your own risk, and you should never enter
          real financial information. We are not a payment processor, money transmitter, financial
          institution, or escrow service.
        </p>
      </Section>

      <Section title="7. Orders, Taxes, Shipping, and Delivery">
        <p>
          Any order confirmation, order number, delivery estimate, tax calculation, or shipping
          charge generated by the Website is a simulated record for demonstration purposes. It does
          not create a binding contract of sale and does not obligate anyone to sell, ship, deliver,
          or fulfill anything. No physical goods will be shipped.
        </p>
        <p>
          Delivery estimates are illustrative and may be generated automatically. We make no
          guarantee regarding delivery dates, transit times, carrier availability, customs
          clearance, or geographic availability. You are responsible for any taxes, duties, or fees
          that might apply in a real transaction.
        </p>
      </Section>

      <Section title="8. Returns, Refunds, and Cancellations">
        <p>
          References to returns, refunds, exchanges, or cancellations on the Website are
          illustrative only. Because no real products are sold and no real payments are collected,
          no real return, refund, exchange, or cancellation process exists. Any simulated refund or
          cancellation is not a promise of a real refund or cancellation.
        </p>
      </Section>

      <Section title="9. Acceptable Use">
        <p>You agree not to use the Website to:</p>
        <ul style={styles.list}>
          <li>Violate any applicable law, regulation, or third-party right.</li>
          <li>Attempt to gain unauthorized access to accounts, servers, databases, or networks.</li>
          <li>Interfere with or disrupt the Website, its infrastructure, or other users.</li>
          <li>Introduce malware, viruses, trojans, worms, or other harmful code.</li>
          <li>Scrape, harvest, or collect data through automated means without permission.</li>
          <li>Impersonate any person or entity or misrepresent your affiliation.</li>
          <li>Use the Website for fraudulent, abusive, harassing, or deceptive activity.</li>
          <li>Reverse engineer, decompile, or attempt to extract source code except as permitted by law.</li>
          <li>Send spam, phishing messages, or unsolicited communications through the Website.</li>
        </ul>
        <p>
          We may investigate and take appropriate action, including suspending or terminating
          access, removing content, or reporting activity to law enforcement, at our sole
          discretion.
        </p>
      </Section>

      <Section title="10. Intellectual Property">
        <p>
          The Website’s design, text, graphics, logos, icons, source code, and other content are
          protected by intellectual property laws and are owned by or licensed to the project
          maintainers, except where otherwise noted. You may not copy, reproduce, distribute,
          modify, publish, sell, license, or exploit any part of the Website without prior written
          permission, except for personal, non-commercial viewing.
        </p>
        <p>
          All third-party trademarks, product names, and brand references remain the property of
          their respective owners. Nothing in these Terms grants you any right or license to use any
          third-party trademark, logo, or brand.
        </p>
      </Section>

      <Section title="11. User Content">
        <p>
          If the Website allows you to submit reviews, comments, messages, or other content, you
          grant us a non-exclusive, worldwide, royalty-free license to use, display, reproduce, and
          distribute that content in connection with the Website. You represent that you own or have
          the necessary rights to submit the content and that it does not violate any law or
          third-party right.
        </p>
        <p>
          We may remove any content that we consider unlawful, offensive, misleading, or otherwise
          inappropriate, without notice and without liability.
        </p>
      </Section>

      <Section title="12. Third-Party Links and Services">
        <p>
          The Website may contain links to third-party websites, images, APIs, or services. Those
          services are not under our control, and we are not responsible for their content,
          policies, availability, security, or practices. You access third-party services at your
          own risk and should review their terms and privacy policies.
        </p>
      </Section>

      <Section title="13. Privacy and Data">
        <p>
          The Website may store limited information such as account names, email addresses, hashed
          passwords, cart contents, and demo order records in a database. You should not submit
          sensitive personal, financial, medical, or confidential information. Data may be lost,
          exposed, corrupted, or deleted due to software errors, hosting issues, security incidents,
          or other events.
        </p>
        <p>
          By using the Website, you consent to the collection, storage, and processing of the
          information you provide for the purpose of operating the demo storefront. Do not use a
          password that you use on any other website or service.
        </p>
      </Section>

      <Section title="14. Disclaimer of Warranties">
        <p>
          THE WEBSITE IS PROVIDED “AS IS” AND “AS AVAILABLE” WITHOUT WARRANTIES OF ANY KIND, WHETHER
          EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE. TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE
          DISCLAIM ALL WARRANTIES, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
          PARTICULAR PURPOSE, TITLE, ACCURACY, AND NON-INFRINGEMENT.
        </p>
        <p>
          We do not warrant that the Website will be uninterrupted, secure, error-free, or free of
          viruses or other harmful components, or that any defects will be corrected. You use the
          Website entirely at your own risk.
        </p>
      </Section>

      <Section title="15. Limitation of Liability">
        <p>
          TO THE MAXIMUM EXTENT PERMITTED BY LAW, THE DEVELOPERS, MAINTAINERS, CONTRIBUTORS, OWNERS,
          OPERATORS, AND AFFILIATES OF THE WEBSITE SHALL NOT BE LIABLE FOR ANY INDIRECT,
          INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF
          PROFITS, REVENUE, DATA, GOODWILL, OR OTHER INTANGIBLE LOSSES, ARISING OUT OF OR RELATED TO
          YOUR USE OF OR INABILITY TO USE THE WEBSITE.
        </p>
        <p>
          THIS LIMITATION APPLIES REGARDLESS OF THE THEORY OF LIABILITY, WHETHER IN CONTRACT, TORT,
          NEGLIGENCE, STRICT LIABILITY, OR OTHERWISE, AND EVEN IF WE HAVE BEEN ADVISED OF THE
          POSSIBILITY OF SUCH DAMAGES. WHERE A JURISDICTION DOES NOT ALLOW THE EXCLUSION OR
          LIMITATION OF CERTAIN LIABILITIES, OUR LIABILITY IN THAT JURISDICTION SHALL BE LIMITED TO
          THE SMALLEST AMOUNT PERMITTED BY LAW.
        </p>
      </Section>

      <Section title="16. Developers Are Not Responsible" highlight>
        <p style={styles.strongPara}>
          TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE DEVELOPERS, MAINTAINERS,
          CONTRIBUTORS, AUTHORS, OWNERS, HOSTING PROVIDERS, AND AFFILIATES OF THIS WEBSITE ARE NOT
          RESPONSIBLE OR LIABLE FOR ANYTHING THAT HAPPENS WITHIN, THROUGH, OR AS A RESULT OF THIS
          WEBSITE.
        </p>
        <p>
          Without limiting the generality of the preceding sentence, the developers are not
          responsible for, and disclaim all liability for, any and all acts, omissions, errors,
          bugs, downtime, outages, data loss, data corruption, unauthorized access, security
          breaches, account compromises, fraudulent activity, inaccurate content, missing content,
          mispriced products, failed orders, failed deliveries, failed payments, chargebacks, third-
          party actions, user conduct, or any other event, loss, injury, or damage of any kind that
          may occur on, through, or in connection with the Website.
        </p>
        <p>
          You acknowledge and agree that you use the Website entirely at your own risk; that the
          Website is a demonstration project; that no real products, payments, deliveries, refunds,
          or services are provided; and that you will not hold the developers or any contributor
          responsible for any consequence of using the Website or relying on any information
          displayed on it.
        </p>
      </Section>

      <Section title="17. Indemnification">
        <p>
          You agree to indemnify, defend, and hold harmless the developers, maintainers,
          contributors, owners, operators, and affiliates of the Website from and against any
          claims, demands, liabilities, damages, losses, costs, and expenses, including reasonable
          legal fees, arising out of or related to your use of the Website, your violation of these
          Terms, or your violation of any law or third-party right.
        </p>
      </Section>

      <Section title="18. Governing Law and Dispute Resolution">
        <p>
          These Terms shall be governed by and construed in accordance with the laws of the
          jurisdiction in which the project maintainer resides, without regard to its conflict of
          law principles. Any dispute arising out of or relating to these Terms or the Website shall
          be subject to the exclusive jurisdiction of the courts located in that jurisdiction,
          except where prohibited by law.
        </p>
        <p>
          Before initiating any formal dispute, you agree to contact the project maintainers and
          attempt to resolve the matter informally in good faith.
        </p>
      </Section>

      <Section title="19. Changes to These Terms">
        <p>
          We may update, revise, or replace these Terms at any time without prior notice. The
          “Last updated” date at the top of this page reflects the most recent revision. Your
          continued use of the Website after changes are posted constitutes your acceptance of the
          revised Terms. You are responsible for reviewing this page periodically.
        </p>
      </Section>

      <Section title="20. Severability and Entire Agreement">
        <p>
          If any provision of these Terms is found to be invalid, illegal, or unenforceable, that
          provision shall be limited or eliminated to the minimum extent necessary, and the
          remaining provisions shall remain in full force and effect. These Terms, together with any
          policies referenced on the Website, constitute the entire agreement between you and us
          regarding the Website and supersede any prior agreements or understandings.
        </p>
      </Section>

      <Section title="21. Contact">
        <p>
          Questions about these Terms should be directed to the project maintainers through the
          repository where this project is hosted. Do not send sensitive personal or financial
          information.
        </p>
      </Section>

      <div style={styles.footerNote}>
        <p>
          By continuing to use Tesla Mart, you acknowledge that you have read, understood, and agreed
          to these Terms &amp; Conditions, including the limitation of liability and the section
          stating that the developers are not responsible for anything that happens within the
          Website.
        </p>
        <Link to="/shop" className="btn btn-primary" style={{ marginTop: "1.5rem" }}>
          Back to Shop
        </Link>
      </div>
    </div>
  );
}

function Section({ title, children, highlight }) {
  return (
    <section style={{ ...styles.section, ...(highlight ? styles.highlight : {}) }}>
      <h2 style={styles.sectionTitle}>{title}</h2>
      {children}
    </section>
  );
}

const styles = {
  wrap: { padding: "3.5rem 1.5rem 6rem", maxWidth: "840px" },
  eyebrow: {
    fontSize: "0.75rem",
    fontWeight: 700,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: "#737373",
    marginBottom: "0.5rem",
  },
  title: {
    fontSize: "clamp(2rem, 5vw, 3rem)",
    fontWeight: 800,
    letterSpacing: "-0.03em",
    color: "#ffffff",
    lineHeight: 1.1,
  },
  updated: {
    fontSize: "0.875rem",
    color: "#737373",
    marginTop: "0.75rem",
    paddingBottom: "2rem",
    borderBottom: "1px solid #2a2a2a",
  },
  intro: {
    fontSize: "1rem",
    lineHeight: 1.8,
    color: "#a3a3a3",
    padding: "1.75rem 0",
    borderBottom: "1px solid #2a2a2a",
  },
  section: {
    padding: "1.75rem 0",
    borderBottom: "1px solid #1a1a1a",
  },
  highlight: {
    background: "#111111",
    border: "1px solid #3a3a3a",
    borderRadius: "12px",
    padding: "1.75rem",
    margin: "1.75rem 0",
  },
  sectionTitle: {
    fontSize: "1.15rem",
    fontWeight: 700,
    color: "#ffffff",
    marginBottom: "0.85rem",
    letterSpacing: "-0.01em",
  },
  list: {
    listStyle: "disc",
    paddingLeft: "1.35rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.45rem",
    color: "#a3a3a3",
    lineHeight: 1.7,
    margin: "0.5rem 0 1rem",
  },
  strongPara: {
    color: "#ffffff",
    fontWeight: 700,
    fontSize: "1.05rem",
    lineHeight: 1.7,
  },
  footerNote: {
    paddingTop: "2.5rem",
    textAlign: "center",
  },
};
