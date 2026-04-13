import Header from "@/components/Header";
import TeamList from "@/components/TeamList";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Meet Our Expert Trainers at Elite Fitness Studio - Elite Fitness Studio",
  description: "Discover our team of certified trainers and their specialties to help you achieve your fitness goals."
};

export default function TrainersPage() {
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
  const teamlistProps = {
    'trainers': [
        {
            'name': 'John Doe',
            'specialty': 'Strength Training',
            'experience': '5 years',
            'icon': 'Users'
        },
        {
            'name': 'Jane Smith',
            'specialty': 'Yoga and Flexibility',
            'experience': '8 years',
            'icon': 'Star'
        },
        {
            'name': 'Emily Johnson',
            'specialty': 'Nutrition Coaching',
            'experience': '3 years',
            'icon': 'Shield'
        },
        {
            'name': 'Michael Brown',
            'specialty': 'Cardio and Endurance',
            'experience': '6 years',
            'icon': 'Users'
        },
        {
            'name': 'Sarah Davis',
            'specialty': 'Group Fitness',
            'experience': '4 years',
            'icon': 'Star'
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
      <TeamList {...teamlistProps} />
      <CTA {...ctaProps} />
      <Footer {...footerProps} />
    </main>
  );
}