import SidebarLayout from '../components/SidebarLayout';
import Resume from '../components/Resume';

export default function ResumePage() {
  return (
    <SidebarLayout 
      title="Resume - PRAJA ROSAN" 
      description="Professional resume of PRAJA ROSAN - AI Student and Full-Stack Developer from Nepal studying in Japan."
    >
      <section className="section-padding py-20">
        <div className="container-max">
          <Resume />
        </div>
      </section>
    </SidebarLayout>
  );
} 