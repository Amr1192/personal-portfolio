const Skills = () => {
  const skills = [
    { name: "PHP", percentage: 90 },
    { name: "Laravel", percentage: 90 },
    { name: "React", percentage: 80 },
    { name: "Vue", percentage: 70 },
    { name: "Node js", percentage: 80 },
    { name: "SQL", percentage: 95 },
  ];
  return (
    <>
      <div className="p-5 container">
        <h2 className="text-center text-primary fw-bold pb-2">Skills</h2>
        <ul className="p-5 list-unstyled">
          {skills.map((skill, index) => {
            return (
              <li key={index} className="row mb-4 align-items-center d-flex">
                <div className="col-2  fs-5 text-muted fw-bold ps-2">
                  {skill.name}
                </div>

                <div className="col-8 ">
                  <div className="progress">
                    <div
                      className=" progress-bar bg-primary "
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                </div>

                <div className="ps-3 text-primary col-2 fs-5">
                  {skill.percentage}%
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};

export default Skills;
