import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import Services from "@/components/Services";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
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
  const heroProps = {
    'headline': 'Unleash Your Potential with Elite Fitness',
    'subheadline': 'Discover amazing features and services',
    'primaryCta': 'Get Started',
    'secondaryCta': 'Learn More',
    'title': 'Unleash Your Potential with Elite Fitness',
    'tagline': 'Join our community of health-conscious professionals and experience customized fitness solutions that fit your lifestyle.'
};
  const featuresProps = {
    'title': 'Why Choose Elite Fitness Studio',
    'subtitle': 'We provide the best fitness solutions tailored for your unique needs.',
    'features': [
        {
            'icon': 'UserCheck',
            'title': 'Personalized Training',
            'description': 'One-on-one coaching designed for your fitness goals.'
        },
        {
            'icon': 'Activity',
            'title': 'Dynamic Group Classes',
            'description': 'Engaging classes that motivate and challenge you.'
        },
        {
            'icon': 'Heart',
            'title': 'Holistic Wellness Programs',
            'description': 'Comprehensive programs that enhance your health and well-being.'
        }
    ]
};
  const statsProps = {
    'title': 'Our Impact',
    'stats': [
        {
            'number': '1000+',
            'label': 'Members Transformed',
            'icon': 'Users'
        },
        {
            'number': '98%',
            'label': 'Member Satisfaction Rate',
            'icon': 'Star'
        },
        {
            'number': '5+',
            'label': 'Years of Excellence',
            'icon': 'Shield'
        }
    ]
};
  const testimonialsProps = {
    'title': 'What Our Clients Say',
    'testimonials': [
        {
            'name': 'John Doe',
            'role': 'Marketing Executive',
            'feedback': 'The personalized training has changed my life!',
            'rating': 5
        },
        {
            'name': 'Jane Smith',
            'role': 'Software Developer',
            'feedback': 'I love the group classes! They keep me motivated.',
            'rating': 4
        }
    ]
};
  const servicesProps = {
    'title': 'Our Services',
    'subtitle': 'Explore the range of fitness solutions we offer',
    'services': [
        {
            'icon': 'Dumbbell',
            'title': 'Personal Training',
            'description': 'One-on-one personalized training sessions tailored to your fitness goals, led by certified trainers.',
            'price': '$75/session'
        },
        {
            'icon': 'Users',
            'title': 'Group Classes',
            'description': 'Join our energetic group classes including HIIT, yoga, and spin, designed to motivate and inspire.',
            'price': '$25/class'
        },
        {
            'icon': 'Heart',
            'title': 'Nutrition Coaching',
            'description': 'Get personalized meal plans and nutritional guidance to complement your fitness journey.',
            'price': '$150/month'
        }
    ]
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
      <Hero {...heroProps} />
      <Features {...featuresProps} />
      <Stats {...statsProps} />
      <Testimonials {...testimonialsProps} />
      <Services {...servicesProps} />
      <CTA {...ctaProps} />
      <Footer {...footerProps} />
    </main>
  );
}