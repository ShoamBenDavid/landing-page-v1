import './Testimonials.css';

interface Testimonial {
  text: string;
  name: string;
  title: string;
  avatar?: string;
}

const Testimonials = () => {
  const testimonials: Testimonial[] = [
    {
      text: 'Whitepace is designed as a collaboration tool for businesses that is a full project management solution.',
      name: 'Dheron Shaw, M.D.',
      title: 'CEO, Whitepace',
    },
    {
      text: 'Whitepace is designed as a collaboration tool for businesses that is a full project management solution.',
      name: 'Dheron Shaw, M.D.',
      title: 'CEO, Whitepace',
    },
    {
      text: 'Whitepace is designed as a collaboration tool for businesses that is a full project management solution.',
      name: 'Dheron Shaw, M.D.',
      title: 'CEO, Whitepace',
    },
  ];

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <h2 className="testimonials-title">
          What Our Clients <span className="highlight">Says</span>
        </h2>
        <div className="testimonials-cards">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`testimonial-card${index > 0 ? ' testimonial-card-alt' : ''}`}
            >
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">{testimonial.text}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {testimonial.avatar || (
                    <div className="avatar-placeholder">
                      {testimonial.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="testimonial-info">
                  <div className="testimonial-name">{testimonial.name}</div>
                  <div className="testimonial-title">{testimonial.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="testimonials-pagination">
          <span className="pagination-dot active"></span>
          <span className="pagination-dot"></span>
          <span className="pagination-dot"></span>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;


