const Projects = () => {
  const src = [
    "./imgs/attendance management.png",
    "./imgs/admin dashboard.png",
    "./imgs/cart.png"
  ];

  const projects = [
    "Job Board Website",
    "HR Management System",
    "E-Commerce"
  ];

  const descriptions = [
    "A full-featured job board platform for posting and applying to jobs.",
    "An HR management system for handling employee data and attendance.",
    "An e-commerce platform for buying and selling products online."
  ];

  const links = [
    "https://drive.google.com/file/d/1E-zvS7kPc1B6KMINaKVIdvCWATmqBXv4/view?usp=drive_link",
    "https://drive.google.com/file/d/1vzJSdLc5JzmZTyuDIEMyQY8L09cAzbsi/view?usp=drive_link",
    "https://drive.google.com/file/d/1nR2ATrsZ0LrX1NKOBMJJYlNRk86rV-nh/view?usp=drive_link"
  ];

  return (
    <div className="container">
      <h2 className="text-center text-primary fw-bold pb-5">Projects</h2>
      <div className="row g-4">
        {src.map((imageSrc, index) => (
          <div key={index} className="col-12 col-md-4 p-2">
            <div className="card h-100 shadow-sm" style={{ borderRadius: "12px", overflow: "hidden" }}>
              <img
                src={imageSrc}
                className="card-img-top"
                style={{
                  height: "250px",
                  objectFit: "cover",
                  width: "100%"
                }}
                alt={projects[index]}
              />
              <div className="card-body">
                <h5 className="card-title">{projects[index]}</h5>
                <p className="card-text">{descriptions[index]}</p>
                <a
                  href={links[index]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  More Details
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
