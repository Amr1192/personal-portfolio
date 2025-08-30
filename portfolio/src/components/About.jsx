const About = () => {
  return (
    <>
      <div className="container row p-5 d-flex align-items-center">
        <h2 className="col-3 text-primary ms-5 fw-bold">About Me</h2>
        <div className="col-7 fs-5 fw-bold">
          I'm a Full Stack Developer with a passion for building fast, scalable, and
          user-friendly web applications. Whatever service you need in your website would be here.<br />
          <a href="/Amr Ahmed.pdf" download="Amr Ahmed.pdf">
            <button className="btn btn-primary mt-3">Download Resume</button>
          </a>
        </div>
      </div>
    </>
  );
};

export default About;
