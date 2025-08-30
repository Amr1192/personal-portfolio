const Footer = () => {
  return (
    <div className="bg-dark text-white mt-5 py-4 footer">
      <div className="container text-center">
        <div className="row">
          <div className="col-sm-6">
            <h5>Social</h5>
            <a
              href="https://www.linkedin.com/in/amr-ahmed1"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <br />
            <a
              href="https://github.com/Amr1192"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
             {/* <i class="fa-brands fa-square-github fa-xl"></i> */}
            </a>
            <br />
            <a
              href="https://www.upwork.com/freelancers/~01dddf35b54761b346"
              target="_blank"
              rel="noopener noreferrer"
            >
              Upwork
            </a>
            <br />
          </div>

          <div className="col-sm-6">
            <h5>Contact</h5>
            <a href="tel:+201032129952">Phone</a>
            <br />
            <a href="mailto:amr.ahmed11922911@gmail.com">Email</a>
            <br />
            <a
              href="https://wa.me/201032129952"
              target="_blank"
              rel="noopener noreferrer"
              id="whatsapp"
            >
              Whatsapp
            </a>
            <br />
          </div>
        </div>

        <hr className="my-3" />
        <p>&copy; 2025 My Portfolio. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
