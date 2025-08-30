import "./Title.css";
const Title = () => {
  const name = "Amr Ahmed"
  return (
    <>
      <div className="title mt-5">
        <div className="p-5">
          <h1 className="p-5 pb-2 text-light">I am {name}</h1>
          {/* <h2 className="pt-0 p-5 lead text-white fs-1 mt-5">I am a </h2> */}
        </div>
      </div>
    </>
  );
};

export default Title;
