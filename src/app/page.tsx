import Button from "@/components/Button";
import Header from "@/components/Header";
import Image from "next/image";
import CardActions from "@/components/CardActions";
import { cardsActions, cardsFeatures } from "@/mocks";
import Service from "@/components/Service";
import CardFeature from "@/components/CardFeature";

export default function Home() {
  return (
    <div className="flex flex-col gap-32 px-8">
      <Header />
      <main className="flex justify-between ">
        <section className="w-1/2">
          <h1>
            We Provide High Quality <span>Dental</span> Services
          </h1>
          <p>
            Appropriately embrace transparent materials via turnkey niche markets.
          </p>
          <div className="flex gap-32">
            <Button label="Get Started" />
            <Button label="Learn More" variant="secondary" />
          </div>
        </section>
        <section className="relative w-1/2">
          <Image src="/illustrations/hero-main.png" fill sizes="(max-width: 768px) 50vw" alt="image of a young and white doctor" />
        </section>
      </main>

      <article className="flex justify-between">
        <section>
          <h2> How to get our service? </h2>
          <p>Just follow these simple steps</p>
        </section>
        <section className="flex">
          {cardsActions.map(item =>
            <CardActions key={item.id} icon={item.icon} label={item.label} />
          )}
        </section>
      </article>

      <article className="flex">
        <section className="flex flex-col">
          <h2>Always Lough Whenever Its Possible</h2>
          <Image src="/illustrations/what-we-provide.png" alt="illustration of a young and white doctor talking something" width={300} height={300} />
        </section>

        <section className="flex flex-col">
          <p>
            We also offer treatments that improve the appearance of
            your smile giving you the confidence boost you deserve.
            The process or our treatment below.
          </p>
          <section className="flex flex-col gap-8">
            <h3>WHAT WE PROVIDE</h3>
            <div className="flex">
              <div className="flex flex-col gap-4">
                <Service label="Check ups" />
                <Service label="Cosmetic dentistry" />
                <Service label="Orthodontics" />
                <Service label="Preventative checks" />
              </div>
              <div className="flex flex-col gap-4">
                <Service label="Emergencies" />
                <Service label="Dental implants" />
                <Service label="Children’s dentistry" />
                <Service label="Telephone consultations" />
              </div>
            </div>
          </section>
        </section>
      </article>

      <article className="flex flex-col">
        <div className="flex justify-between">
          <h2> What Make Us More Special</h2>
          <h2> KEY FEATURE</h2>
        </div>
        <section className="flex flex-wrap gap-8">
          {cardsFeatures.map(item =>
            <CardFeature key={item.id} description={item.description} illustration={item.icon} label={item.label} />
          )}
        </section>
      </article>

      <article>
        <h2>Let Us Brighten Your Smile!</h2>
        <p>Helping patients achieve good dental health & beautiful smile is a privilege & responsibility. For over 30 years, we proudly provided the best dental experience in New York. Our comfort-first approach is designed to meet the needs of you & your entire family.</p>
        <Button label="Make an appointment" variant="secondary" />
      </article>

      <article>
        <div>
          <h2> WHO WE ARE</h2>
          <h2> Our Glorious History</h2>
        </div>
        <section>
          <Image />
          <div>
            <h3>Our history</h3>
            <p>
              Dentics is a well-known name in dental and oral care in New York.
              The journey of this institution started in 1990 under the hands of Dr. Jonathon Doe,
              Gold Medalist of Harvard University. Dentics dental center has been leading the way
              in dental treatment in USA for more than 30 years in keeping with the evolution of time
              and the modernization of the era.
            </p>
          </div>
        </section>
      </article>

      <article>
        <div>
          <h2>Meet Some of Our Brains</h2>
          <h2>MEET OUR DOCTORS</h2>

        </div>
      </article>
    </div>
  )
}
