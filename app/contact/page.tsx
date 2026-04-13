import Header from "@/components/Header";
import ContactForm from "@/components/ContactForm";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contact Elite Fitness Studio - Elite Fitness Studio",
  description: "Get in touch with us for questions, membership inquiries, and more."
};

export default function ContactPage() {
  const headerProps = {
    'logo': 'Elite Fitness Studio',
    'navigation': [
        {
            'label': 'Home',
            'path': '/'
        },
        {
            'label': 'Trainers',
            'path': '/trainers'
        },
        {
            'label': 'Membership',
            'path': '/membership'
        },
        {
            'label': 'Contact',
            'path': '/contact'
        }
    ]
};
  const contactformProps = {
    'title': 'Get in Touch with Us',
    'subtitle': 'We're here to help you on your fitness journey. Fill out the form below to reach us.'
};
  const ctaProps = {
    'title': 'Join Us Today!',
    'description': 'Experience the best fitness solutions tailored just for you.',
    'primaryButton': 'Get Started',
    'secondaryButton': 'Learn More'
};
  const footerProps = {
    'companyName': 'Elite Fitness Studio',
    'copyright': '© 2026 Elite Fitness Studio. All rights reserved',
    'links': [
        {
            'label': 'Privacy',
            'path': '/privacy'
        },
        {
            'label': 'Terms',
            'path': '/terms'
        }
    ]
};

  return (
    <main className="min-h-screen">
      <Header {...headerProps} />
      <ContactForm {...contactformProps} />
      <CTA {...ctaProps} />
      <Footer {...footerProps} />
    </main>
  );
}