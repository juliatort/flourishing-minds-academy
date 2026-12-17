import React from 'react';
import { createRoot } from 'react-dom/client';
import { Sprout, Menu, ArrowDown, Flower2, BookOpen, UsersRound, HeartHandshake, Hand, Lightbulb, Leaf, Star, GraduationCap } from 'lucide-react';
import './styles.css';

const quotes = {
  reggio: '“Rather, it is the process of creating—the enjoyment of creating together—that is at the forefront of the endeavor.”',
  personalized: [
    '“The rigor doesn’t change, and students are still expected to explain their thinking and use evidence. The key is flexibility—offering students a variety of opportunities to engage with the learning in a way that supports them.”',
    '“Giving students control over their learning helps them uncover how they learn best and supports the development of self-regulatory skills, both of which aid in life-long learning.”'
  ],
  handsOn: '“Learning by doing isn’t just a style preference—it fundamentally changes how students retain the material and how well they perform on it afterward.”'
};

function Quote({ children }) {
  return <blockquote className="quote"><span className="quote-mark">“</span><p>{children.replace(/^“|”$/g, '')}</p></blockquote>;
}

function Header() {
  return <header className="header"><a className="brand" href="#home"><span className="brand-icon"><Sprout size={25}/></span><span>Flourishing Minds<small>ACADEMY</small></span></a><nav><a href="#about">Our School</a><a href="#approaches">Our Approaches</a><a href="#features">Key Features</a></nav><a className="header-cta" href="#about">Discover our school <span>↗</span></a><button className="menu-button" aria-label="Menu"><Menu/></button></header>;
}

function App() {
  return <>
    <Header />
    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> AN ELEMENTARY SCHOOL IN READING, MA</div>
          <h1>Where every child<br/><em>has room to grow.</em></h1>
          <p className="hero-subtitle">Flourishing Minds Academy</p>
          <a className="primary-link" href="#about">Explore our school <ArrowDown size={16}/></a>
          <div className="hero-note"><Sprout size={17}/><span>Elementary · Grades 1–6</span></div>
        </div>
        <div className="hero-art">
          <img className="hero-image" src="https://images.unsplash.com/photo-1476231682828-37e571bc172f?auto=format&fit=crop&w=1200&q=85" alt="Sunlight filtering through a lush green garden" />
          <div className="image-caption"><span className="caption-dot"/> Where Every Child Has Room to Grow</div>
          <div className="floating-leaf leaf-one"><Leaf size={42}/></div>
          <div className="floating-leaf leaf-two"><Flower2 size={34}/></div>
        </div>
        <div className="hero-bottom"><span>01 / 03</span><span className="bottom-rule"/><span>GROWING TOGETHER</span></div>
      </section>

      <section className="mission section-wrap" id="about">
        <div className="section-kicker"><span>01</span><span className="kicker-line"/> OUR SCHOOL</div>
        <div className="mission-grid">
          <div><h2>A welcoming place<br/>to <em>flourish.</em></h2><p className="location"><Sprout size={16}/> Reading, Massachusetts <span>·</span> Grades 1–6</p></div>
          <div className="mission-text"><h3>Our Mission</h3><p>At Flourishing Minds Academy, our mission is to create a welcoming and supportive environment where every child feels valued, encouraged, and inspired to grow. Through hands-on learning, exploration, collaboration, and opportunities for independence, we strive to help every student develop academically, socially, and emotionally while becoming a confident and curious lifelong learner.</p></div>
        </div>
      </section>

      <section className="approaches section-wrap" id="approaches">
        <div className="section-kicker"><span>02</span><span className="kicker-line"/> EDUCATIONAL APPROACHES</div>
        <div className="section-heading"><h2>Educational<br/><em>approaches.</em></h2></div>
        <div className="approach-grid">
          <article className="approach-card reggio-card">
            <div className="card-topline"><span>01 / APPROACH</span><Flower2 size={22}/></div>
            <div className="approach-image"><img src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=1000&q=85" alt="Sunlit green trees and nature"/></div>
            <h3>Reggio Emilia</h3>
            <p>The Reggio Emilia approach is important as it recognizes that children have the ability to lead their own exploration and understanding of the environment around them. This approach encourages students to express themselves and use their judgment and ideas, which helps develop independence.</p>
            <p>Children are allowed freedom in the classroom in their learning, essentially leading themselves. They can explore and figure things out for themselves, rather than just being talked at or having the teacher be a “dictator” in the classroom.</p>
            <p>While freedom and independence are valued in this approach, collaboration and building relationships, specifically between the teacher, families, and environment, are also highly valued. The focus is on the journey, not just the end goal, prioritizing working together and sharing curiosity and creativity to learn from one another.</p>
            <Quote>{quotes.reggio}</Quote>
          </article>
          <article className="approach-card project-card">
            <div className="card-topline"><span>02 / APPROACH</span><Lightbulb size={22}/></div>
            <div className="approach-image"><img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85" alt="Bright classroom with tables for collaborative learning"/></div>
            <h3>Project-Based Learning</h3>
            <p>Project-based schools focus on students learning through experiential learning, which is a more engaging and meaningful way to learn, rather than listening to a teacher talk or taking notes. These schools adapt John Dewey’s learning by doing theory and also give students opportunities to collaborate as they learn together, using communication and critical thinking skills.</p>
            <p>Through project-based learning, students are able to learn as they go and apply their knowledge to real-life situations. Project-based learning proves to be powerful as it teaches children life skills and lessons beyond just learning content material. It allows students to take an active role in their education while working through challenges, encouraging responsibility and confidence.</p>
            <div className="quote-spacer"><Quote>{quotes.handsOn}</Quote></div>
          </article>
        </div>
      </section>

      <section className="features section-wrap" id="features">
        <div className="section-kicker"><span>03</span><span className="kicker-line"/> KEY DESIGN FEATURES</div>
        <div className="section-heading feature-heading"><h2>Key design<br/><em>features.</em></h2></div>
        <div className="feature-list">
          <article className="feature-row">
            <div className="feature-icon"><UsersRound size={30}/></div>
            <div className="feature-main"><span className="feature-number">01</span><h3>Personalized Learning</h3><p>Personalized learning recognizes that students have different needs and styles of learning. It adjusts instruction to meet a child’s learning preferences and interests, helping them to be more engaged in material. Students can work closely alongside their teacher in their learning as they have more opportunities in discovering how they learn best.</p><p>This helps them to be confident in the classroom as they can learn new material through ways they are comfortable with, such as reading, writing, drawing, or working with a partner. Personalized learning creates an environment where students feel understood and involved in their education, promoting success.</p><div className="feature-quotes"><Quote>{quotes.personalized[0]}</Quote><Quote>{quotes.personalized[1]}</Quote></div></div>
            <div className="feature-side"><img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=700&q=85" alt="Student learning and drawing at a desk"/></div>
          </article>
          <article className="feature-row">
            <div className="feature-icon"><HeartHandshake size={30}/></div>
            <div className="feature-main"><span className="feature-number">02</span><h3>Social and Emotional Learning</h3><p>Social and emotional learning (SEL) is crucial in teaching children skills that lead to growth emotionally and personally. It helps children understand how to manage relationships, stress, decisions, and collaboration, to work towards healthy social development.</p><p>Without social and emotional skills, children are more likely to struggle with behavior and relationship issues, which can interrupt their learning in school. SEL teaches children how to manage their feelings, assisting in learning how to self-regulate and develop healthy connections. It also can help in increasing students’ academic performance, especially seen by the study of test score improvements of those who experienced SEL programs in school.</p></div>
            <div className="feature-side"><img src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=700&q=85" alt="Children working together in a classroom"/></div>
          </article>
          <article className="feature-row">
            <div className="feature-icon"><Hand size={30}/></div>
            <div className="feature-main"><span className="feature-number">03</span><h3>Hands-on Learning</h3><p>Hands-on learning proves to be beneficial for students, helping them better understand concepts through direct experiences and activities. It assists students in remembering content and material later on as learning by doing impacts how they store and retrieve information.</p><p>Hands-on learning allows them to be an active participant in their learning, increasing engagement and meaning as they are able to connect what they are learning to real-life situations and circumstances they may be familiar with. Research has shown that hands-on learning can improve students’ academic performance in comparison to traditional learning techniques, like simply listening to a teacher talk.</p><div className="feature-quotes"><Quote>{quotes.handsOn}</Quote></div></div>
            <div className="feature-side"><img src="https://images.unsplash.com/photo-1560785496-3c9d27877182?auto=format&fit=crop&w=700&q=85" alt="Hands-on creative activity with colorful learning materials"/></div>
          </article>
        </div>
      </section>

      <section className="closing">
        <div className="closing-flower"><Sprout size={42}/></div>
        <p className="closing-kicker">FLOURISHING MINDS ACADEMY</p>
        <h2>Where every child<br/><em>has room to grow.</em></h2>
        <p className="closing-location"><GraduationCap size={17}/> Elementary · Grades 1–6 · Reading, Massachusetts</p>
      </section>
    </main>
    <footer><a className="brand footer-brand" href="#home"><span className="brand-icon"><Sprout size={22}/></span><span>Flourishing Minds<small>ACADEMY</small></span></a><span>Where Every Child Has Room to Grow</span><a href="#home" className="back-top">Back to top ↑</a></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
