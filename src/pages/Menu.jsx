import heroImg from "../assets/images/plat2.png";
import CardMenu from "../compenents/CardMenu";

const Menu = ({ h1, p }) => {
  return (
    <>
      {" "}
      <section
        id="accueil"
        className="relative flex min-h-[200px] flex-col justify-center overflow-hidden bg-black pt-24 sm:min-h-[300px] lg:min-h-[450px] lg:pt-20"
      >
        <img
          src={heroImg}
          alt="Cuisine africaine Savana Restaurant"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-16 sm:px-6 sm:py-20 lg:px-12">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-extrabold leading-[1.08] text-white min-[400px]:text-5xl sm:text-6xl lg:text-8xl">
              {h1}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-gray-200 sm:mt-7 sm:text-lg sm:leading-8 lg:text-2xl">
              {p}
            </p>
          </div>
        </div>
      </section>
      <section>
        <CardMenu />
      </section>
    </>
  );
};

export default Menu;
