import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/sections/page-header";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import chessImg from "../../../../public/chess.jpg";
import executiveDirectorImg from "../../../../public/executive director image.jpeg";

export const metadata: Metadata = {
  title: "Leadership & Board",
  description: "How the African Sports Law and Policy Centre is led and governed.",
};

const ROLES = [
  {
    title: "Board of Directors",
    description:
      "Provides strategic oversight of the Centre and safeguards its intellectual, editorial and institutional independence. The Board sets institutional direction without directing the day-to-day findings or public positions of ASLPC's research and policy work.",
  },
  {
    title: "Executive Director",
    description:
      "Leads implementation of the Centre's strategy, research agenda, divisional work, partnerships and operations, reporting to the Board of Directors.",
  },
  {
    title: "Advisory Council / Fellows Network",
    description:
      "A complementary, purely advisory body drawing on respected academics, judges, lawyers, sports administrators, athletes, policymakers and international experts, providing external perspective on the Centre's work without directive authority.",
  },
];

export default function LeadershipPage() {
  return (
    <>
      <PageHeader
        eyebrow="Institute"
        title="Leadership & Board"
        description="ASLPC's leadership model follows a simple three-tier logic, designed to combine strategic oversight, operational leadership and independent external perspective."
        image={chessImg}
      />

      <section className="py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Governance Roles" title="How the Centre is led" />
          <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-3">
            {ROLES.map((role) => (
              <div key={role.title} className="min-w-0 border-t border-line pt-5">
                <h3 className="font-serif text-lg text-ink">{role.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{role.description}</p>
              </div>
            ))}
          </div>

          <article className="mt-20 border-t border-line pt-12 lg:mt-24 lg:pt-16">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.5fr)] lg:gap-16">
              <figure className="mx-auto w-full min-w-0 max-w-md lg:sticky lg:top-24 lg:mx-0 lg:self-start">
                <div className="relative border border-accent/40 bg-surface p-2">
                  <Image
                    src={executiveDirectorImg}
                    alt="Andrew Bukenya, Executive Director of the African Sports Law and Policy Centre"
                    sizes="(max-width: 448px) 100vw, 28rem"
                    className="aspect-4/5 w-full object-cover object-[center_28%]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 left-2 h-1 w-16 bg-accent"
                  />
                </div>
                <figcaption className="mt-3 flex items-center gap-3 border-l-2 border-accent pl-4 text-xs leading-relaxed">
                  <span className="font-semibold text-ink">Andrew Bukenya</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-line" />
                </figcaption>
              </figure>

              <div className="min-w-0">
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">
                  <span aria-hidden="true" className="h-px w-8 bg-accent" />
                  Executive Director
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
                  Andrew Bukenya
                </h2>
                <p className="mt-4 inline-block border-l-2 border-accent bg-surface px-4 py-2 text-sm leading-relaxed text-muted sm:text-base">
                  African Sports Law and Policy Centre (ASLPC)
                </p>

                <div className="mt-8 space-y-8 text-sm leading-7 text-muted sm:text-base">
                  <p>
                    Andrew Bukenya is a Ugandan lawyer, researcher and economist whose
                    multidisciplinary experience spans law, taxation, finance, public
                    administration, the private sector and civil society. His work is
                    grounded in how legal frameworks, economic systems, public
                    institutions and community engagement shape institutional
                    performance, development and social transformation.
                  </p>
                  <section
                    aria-labelledby="director-experience"
                    className="border-t-2 border-accent/50 pt-4"
                  >
                    <h3 id="director-experience" className="font-serif text-lg text-ink">
                      Professional experience
                    </h3>
                    <p className="mt-3">
                      At the Uganda Revenue Authority, his experience in taxation and
                      tax education has given him practical insight into public
                      finance, revenue administration, regulatory compliance and
                      institutional accountability. His engagement with the private
                      sector and finance informs his understanding of investment,
                      economic management and financial sustainability. Through civil
                      society organisations including World Vision, KIPU Foundation
                      and KAMPOT Foundation, he has developed an appreciation of
                      community development, stakeholder engagement, social
                      accountability and civic participation.
                    </p>
                  </section>
                  <section
                    aria-labelledby="director-expertise"
                    className="border-t-2 border-accent/50 pt-4"
                  >
                    <h3 id="director-expertise" className="font-serif text-lg text-ink">
                      Areas of expertise
                    </h3>
                    <p className="mt-3">
                      His legal, academic and research interests sit at the
                      intersection of law, economics and public policy, with particular
                      focus on sports law, sports governance, sporting integrity,
                      athlete rights and the sustainable development of African sport.
                      He is interested in effective sports administration, athlete
                      protections, institutional accountability, investment and
                      sustainable sports industries. His wider interests include the
                      financing and economic organisation of sport, regulation of
                      sports-related activities, and sport&apos;s contribution to
                      employment, social inclusion and economic transformation.
                    </p>
                  </section>
                  <section
                    aria-labelledby="director-leadership"
                    className="border-l-2 border-accent bg-ink px-6 py-6 sm:px-7"
                  >
                    <h3 id="director-leadership" className="font-serif text-lg text-accent">
                      Leadership approach
                    </h3>
                    <p className="mt-3 text-paper/85">
                      As Executive Director, he draws on his legal, economic,
                      financial, public-sector and civil-society experience to guide
                      ASLPC&apos;s research, policy engagement and institutional
                      development. He approaches sport as a field of legal regulation
                      and governance, an economic sector and an instrument for social
                      development, and seeks to strengthen the relationship among law,
                      governance, finance, investment and public policy in addressing
                      African sport&apos;s challenges and opportunities.
                    </p>
                    <p className="mt-4 text-paper/85">
                      He advocates an African-centred approach grounded in independent
                      research, contextual understanding, evidence-based policy
                      engagement and institutional collaboration. Through ASLPC, he
                      is committed to stronger legal and regulatory frameworks,
                      accountable sporting institutions, sustainable sports systems,
                      and advancing African knowledge, expertise and participation in
                      international sports law and policy discourse.
                    </p>
                  </section>
                </div>
              </div>
            </div>
          </article>
        </Container>
      </section>
    </>
  );
}
