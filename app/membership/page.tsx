import Header from "@/components/Header";
import Services from "@/components/Services";
import Benefits from "@/components/Benefits";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Membership Options at Elite Fitness Studio - Elite Fitness Studio",
  description: "Explore our flexible membership packages designed for all fitness enthusiasts."
};

export default function MembershipPage() {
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
        },
        {
            'icon': 'Users',
            'title': 'Wellness Programs',
            'description': 'Comprehensive wellness programs focusing on mental and physical health for a balanced lifestyle.',
            'price': '$200/month'
        },
        {
            'icon': 'Dumbbell',
            'title': 'Strength Training',
            'description': 'Build muscle and improve your strength with our specialized strength training programs.',
            'price': '$80/session'
        }
    ]
};
  const benefitsProps = {
    'title': 'Discover the Benefits of Elite Fitness',
    'benefits': [
        {
            'icon': 'Users',
            'title': 'Personalized Training',
            'description': 'Our trainers create customized workout plans that align with your individual fitness goals.'
        },
        {
            'icon': 'Trophy',
            'title': 'Award-Winning Programs',
            'description': 'Join our fitness programs that have received accolades for excellence in health and wellness.'
        },
        {
            'icon': 'Heart',
            'title': 'Holistic Wellness',
            'description': 'We focus on overall wellness, including mental health support, nutrition guidance, and fitness.'
        },
        {
            'icon': 'Users',
            'title': 'Community Support',
            'description': 'Become part of a supportive community that motivates and inspires you to reach your goals.'
        },
        {
            'icon': 'Trophy',
            'title': 'Expert Guidance',
            'description': 'Our certified trainers have years of experience and are here to guide you every step of the way.'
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
      <Services {...servicesProps} />
      <Benefits {...benefitsProps} />
      <CTA {...ctaProps} />
      <Footer {...footerProps} />
    </main>
  );
}