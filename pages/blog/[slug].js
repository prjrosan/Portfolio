import { useRouter } from 'next/router';
import SidebarLayout from '../../components/SidebarLayout';
import { FiArrowLeft, FiCalendar, FiClock } from 'react-icons/fi';
import Link from 'next/link';

export default function BlogPost() {
  const router = useRouter();
  const { slug } = router.query;

  // Blog posts data - same as in blog index
  const posts = {
    'nepali-ai-student-japan-journey': {
      title: 'From Nepal to Japan: My Journey as an AI Student and Full-Stack Developer',
      date: '2024-02-01',
      readTime: '12 min read',
      category: 'Personal Journey',
      tags: ['AI Student', 'Nepal', 'Japan', 'Cross-Cultural', 'Education'],
      content: `
        <h2>The Beginning: Dreams in the Himalayas</h2>
        <p>Growing up in Nepal, I was always fascinated by technology and its potential to bridge gaps between people and cultures. The towering Himalayas around me seemed like barriers, but technology felt like a way to transcend them.</p>
        
        <h2>The Leap to Japan</h2>
        <p>Moving to Japan to study Artificial Intelligence was both exciting and challenging. The cultural differences, language barriers, and academic rigor tested my resilience. But every challenge became a learning opportunity.</p>
        
        <h2>Discovering Full-Stack Development</h2>
        <p>While studying AI, I discovered web development. Starting with Python and Java, I gradually moved to JavaScript, React, and Node.js. Each new technology felt like unlocking a new superpower.</p>
        
        <h2>Building Bridges Through Code</h2>
        <p>My projects like Nisha (chat app), XX-Commerce (e-commerce platform), and Language Barrier app reflect my journey. Each represents not just technical skills, but my desire to connect cultures and solve real problems.</p>
        
        <h2>The Cross-Cultural Advantage</h2>
        <p>Being Nepali in Japan has given me a unique perspective. I understand the challenges of communication barriers, cultural differences, and the need for inclusive technology. This drives my passion for creating applications that bridge these gaps.</p>
        
        <h2>Looking Forward</h2>
        <p>As I continue my AI studies and develop my programming skills, I'm excited about the possibilities. The intersection of AI and web development offers endless opportunities to create meaningful impact.</p>
      `
    },
    'mastering-fullstack-development-ai-student': {
      title: 'Mastering Full-Stack Development as an AI Student: Python to React',
      date: '2024-01-28',
      readTime: '10 min read',
      category: 'Development',
      tags: ['Python', 'JavaScript', 'React', 'Node.js', 'Tailwind CSS', 'Full-Stack'],
      content: `
        <h2>Starting with Python: The Foundation</h2>
        <p>Python was my gateway into programming. Its clean syntax and powerful capabilities made it perfect for understanding algorithms and data structures in my AI studies.</p>
        
        <h2>Java: Object-Oriented Thinking</h2>
        <p>Java taught me the importance of structured programming and object-oriented design. The strong typing system helped me write more reliable code.</p>
        
        <h2>Transitioning to Web Development</h2>
        <p>HTML and CSS were my first steps into web development. Creating visual interfaces felt magical after working with console applications.</p>
        
        <h2>JavaScript: The Game Changer</h2>
        <p>JavaScript opened up a whole new world. From DOM manipulation to asynchronous programming, it became the bridge between my backend knowledge and frontend creativity.</p>
        
        <h2>React: Component-Based Thinking</h2>
        <p>React revolutionized how I think about user interfaces. The component-based architecture aligned perfectly with my object-oriented background from Java.</p>
        
        <h2>Node.js: JavaScript Everywhere</h2>
        <p>Node.js allowed me to use JavaScript on the backend too. Building APIs and real-time applications like Nisha became seamless.</p>
        
        <h2>Tailwind CSS: Rapid Styling</h2>
        <p>Tailwind CSS transformed my approach to styling. The utility-first framework speeds up development while maintaining design consistency.</p>
        
        <h2>The AI Advantage</h2>
        <p>My AI background helps me approach problems algorithmically. Whether it's optimizing React components or designing efficient database queries, the analytical thinking from AI studies proves invaluable.</p>
      `
    },
    'building-nisha-real-time-chat': {
      title: 'Building Nisha: A Real-Time Chat Application with Socket.io',
      date: '2024-01-15',
      readTime: '8 min read',
      category: 'Development',
      tags: ['Socket.io', 'React', 'Real-time', 'Node.js'],
      content: `
        <h2>The Inspiration Behind Nisha</h2>
        <p>Nisha was born from my experience as a Nepali student in Japan. I needed a communication platform that could handle real-time conversations smoothly, regardless of language barriers.</p>
        
        <h2>Technical Architecture</h2>
        <p>The application uses React for the frontend, Node.js and Express for the backend, and Socket.io for real-time communication. MongoDB stores user data and chat history.</p>
        
        <h2>Real-Time Communication with Socket.io</h2>
        <p>Socket.io enables instant messaging, user presence indicators, and typing notifications. The bidirectional communication creates a smooth, responsive chat experience.</p>
        
        <h2>File Sharing System</h2>
        <p>Users can share images, documents, and other files seamlessly. The system handles file upload, storage, and real-time delivery to all participants.</p>
        
        <h2>User Authentication</h2>
        <p>Secure authentication ensures private conversations while maintaining user-friendly access. JWT tokens manage session security.</p>
        
        <h2>Challenges and Solutions</h2>
        <p>Managing real-time state across multiple clients was challenging. I solved this using Redux for state management and careful Socket.io event handling.</p>
        
        <h2>Future Enhancements</h2>
        <p>Plans include message translation, video calling, and AI-powered conversation insights - combining my web development skills with AI studies.</p>
      `
    },
    'xx-commerce-amazon-clone': {
      title: 'XX-Commerce: Building an Amazon-Style E-Commerce Platform',
      date: '2024-01-08',
      readTime: '10 min read',
      category: 'Development',
      tags: ['E-commerce', 'React', 'JavaScript', 'HTML', 'CSS'],
      content: `
        <h2>Project Overview</h2>
        <p>XX-Commerce is a comprehensive e-commerce platform inspired by Amazon's user experience but built with modern web technologies and a focus on performance.</p>
        
        <h2>Frontend Architecture</h2>
        <p>Built with React, the frontend features a responsive design using HTML5, CSS3, and Tailwind CSS. The component-based architecture ensures maintainability and reusability.</p>
        
        <h2>Product Catalog System</h2>
        <p>The product catalog supports categories, filtering, search functionality, and detailed product views. JavaScript handles dynamic interactions and smooth user experience.</p>
        
        <h2>Shopping Cart Functionality</h2>
        <p>The shopping cart persists across sessions, calculates totals dynamically, and handles quantity adjustments smoothly. State management ensures consistency.</p>
        
        <h2>Payment Integration</h2>
        <p>Secure payment processing with multiple payment options. The checkout flow is optimized for conversion while maintaining security standards.</p>
        
        <h2>Order Management</h2>
        <p>Complete order tracking from placement to delivery. Users can view order history, track shipments, and manage returns.</p>
        
        <h2>Performance Optimization</h2>
        <p>Implemented lazy loading, image optimization, and efficient state management to ensure fast loading times and smooth interactions.</p>
        
        <h2>Cross-Cultural Design</h2>
        <p>Drawing from my Nepal-Japan experience, I designed the platform to be culturally neutral and accessible to global users.</p>
      `
    },
    'ai-meets-web-development': {
      title: 'When AI Meets Web Development: A Student\'s Perspective',
      date: '2024-01-05',
      readTime: '7 min read',
      category: 'AI & Tech',
      tags: ['Artificial Intelligence', 'Web Development', 'Machine Learning', 'Innovation'],
      content: `
        <h2>The Intersection of AI and Web Development</h2>
        <p>As an AI student who also develops web applications, I'm constantly discovering how these two fields complement each other in fascinating ways.</p>
        
        <h2>Algorithmic Thinking in Frontend Development</h2>
        <p>AI studies teach you to think algorithmically, which translates beautifully to frontend optimization. React component optimization, state management, and performance tuning all benefit from algorithmic approaches.</p>
        
        <h2>Machine Learning in User Experience</h2>
        <p>Understanding ML concepts helps create smarter user interfaces. From recommendation systems to personalized content, AI principles enhance web applications.</p>
        
        <h2>Data-Driven Development</h2>
        <p>AI emphasizes data analysis, which improves web development through better user analytics, A/B testing, and performance monitoring.</p>
        
        <h2>Intelligent Applications</h2>
        <p>My projects increasingly incorporate AI elements - from natural language processing in chat applications to recommendation algorithms in e-commerce platforms.</p>
        
        <h2>Future Possibilities</h2>
        <p>The convergence of AI and web development opens endless possibilities: intelligent code completion, automated testing, smart UI generation, and adaptive user interfaces.</p>
        
        <h2>Practical Applications in My Work</h2>
        <p>In projects like Language Barrier, I apply AI concepts to solve real-world problems, demonstrating how academic AI knowledge translates to practical web solutions.</p>
      `
    },
    'language-barrier-cross-cultural-coding': {
      title: 'Breaking Language Barriers: Coding Across Cultures in Japan',
      date: '2023-12-25',
      readTime: '9 min read',
      category: 'Experience',
      tags: ['Cross-Cultural', 'Language', 'Japan Experience', 'Innovation'],
      content: `
        <h2>The Challenge of Communication</h2>
        <p>Living in Japan as a Nepali student, I experienced firsthand the challenges of cross-cultural communication. This inspired me to create the Language Barrier application.</p>
        
        <h2>Understanding Cultural Context</h2>
        <p>Language barriers aren't just about words - they're about cultural context, non-verbal communication, and understanding social nuances. This realization shaped my approach to the app.</p>
        
        <h2>Technical Solution to Human Problems</h2>
        <p>The Language Barrier app combines real-time translation with cultural context hints, helping users navigate not just language differences but cultural ones too.</p>
        
        <h2>Design Philosophy</h2>
        <p>I focused on creating stunning visual design with custom logos that transcend language barriers. Visual communication becomes universal when done thoughtfully.</p>
        
        <h2>Learning from Users</h2>
        <p>Testing the app with fellow international students in Japan provided valuable insights into real-world communication challenges and user needs.</p>
        
        <h2>Technology Stack</h2>
        <p>Built with React Native for cross-platform compatibility, the app integrates translation APIs while maintaining smooth, intuitive user experience.</p>
        
        <h2>Impact and Lessons</h2>
        <p>The project taught me that technology should serve human connection, not replace it. The best solutions understand both technical possibilities and human needs.</p>
        
        <h2>Future Vision</h2>
        <p>I envision expanding the app to include cultural etiquette guides, local customs information, and community features that bring people from different cultures together.</p>
      `
    }
  };

  const post = posts[slug];

  if (!post) {
    return (
      <SidebarLayout title="Post Not Found - PRAJA ROSAN">
        <div className="section-padding py-20 text-center">
          <h1 className="text-4xl font-heading font-bold text-accent2 mb-4">Post Not Found</h1>
          <p className="text-accent2/70 mb-8">The blog post you're looking for doesn't exist.</p>
          <Link href="/blog" className="btn-primary">
            Back to Blog
          </Link>
        </div>
      </SidebarLayout>
    );
  }

  return (
    <SidebarLayout 
      title={`${post.title} - PRAJA ROSAN`}
      description={post.title}
    >
      <article className="section-padding py-20">
        <div className="container-max max-w-4xl mx-auto">
          {/* Back Button */}
          <Link href="/blog" className="inline-flex items-center space-x-2 text-highlight hover:text-accent2 transition-colors mb-8">
            <FiArrowLeft size={18} />
            <span>Back to Blog</span>
          </Link>

          {/* Article Header */}
          <header className="mb-12">
            <div className="mb-4">
              <span className="bg-highlight/10 text-highlight px-3 py-1 rounded-full text-sm font-medium">
                {post.category}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-accent2 mb-6 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex items-center space-x-6 text-accent2/60 text-sm">
              <div className="flex items-center space-x-2">
                <FiCalendar size={16} />
                <span>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiClock size={16} />
                <span>{post.readTime}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {post.tags.map((tag, index) => (
                <span key={index} className="bg-accent1 text-accent2 px-3 py-1 rounded-full text-sm">
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {/* Article Content */}
          <div 
            className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:text-accent2 prose-p:text-accent2/80 prose-p:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Author Section */}
          <div className="mt-16 p-8 bg-accent1/30 rounded-lg">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-highlight to-warm-ochre rounded-full flex items-center justify-center">
                <span className="text-white font-heading text-xl font-bold">PR</span>
              </div>
              <div>
                <h3 className="font-heading font-semibold text-accent2 text-lg">PRAJA ROSAN</h3>
                <p className="text-accent2/70">AI Student & Full-Stack Developer from Nepal, studying in Japan</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-12 pt-8 border-t border-accent1">
            <Link href="/blog" className="btn-secondary">
              ← Back to All Posts
            </Link>
          </div>
        </div>
      </article>
    </SidebarLayout>
  );
}
