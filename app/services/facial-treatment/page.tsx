import Image from "next/image"
import Link from "next/link"

export default function FacialTreatmentPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="mt-4 text-4xl font-bold">Facial Treatment</h1>
      <p className="mt-2 text-lg text-muted-foreground">
        A relaxing facial treatment available by appointment at Bunny Massage Spa.
      </p>
      <div className="relative mt-6 h-72 overflow-hidden rounded-xl shadow md:h-96">
        <Image
          src="/health-spa-afro-woman-relaxing-in-spa-with-closed-eyes.jpg"
          alt="Guest relaxing during a spa treatment"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 800px"
          className="object-cover"
        />
      </div>
      <section className="mt-8">
        <h2 className="text-2xl font-semibold">Details</h2>
        <p className="mt-3"><strong>Duration:</strong> 40 mins</p>
        <p className="mt-3"><strong>Price:</strong> ₵300</p>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Contact us when booking to confirm treatment details and availability at your preferred location.
        </p>
        <Link
          href="/appointment?service=Facial%20Treatment"
          className="mt-6 inline-flex rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground shadow-lg transition hover:scale-[1.02]"
        >
          Book Facial Treatment
        </Link>
      </section>
    </main>
  )
}
