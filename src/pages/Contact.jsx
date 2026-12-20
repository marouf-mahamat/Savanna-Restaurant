import React, { useState } from "react";
import { Link } from "react-router";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Formulaire visuel : connexion à une API à ajouter plus tard.
    setSuccess(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#FBF7EF] text-[#17130D]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#17130D] px-6 py-24 text-center text-white sm:py-32">
        <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-[#FDB913]/10 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-[#FDB913]/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <span className="mb-5 inline-block text-sm font-semibold uppercase tracking-[4px] text-[#FDB913]">
            Restons en contact
          </span>

          <h1 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
            Contactez-nous
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
            Une question, une réservation ou une demande particulière ? Notre
            équipe est à votre écoute pour vous accompagner et rendre votre
            expérience chez Savana Restaurant inoubliable.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
            <Link
              to="/"
              className="text-gray-400 transition hover:text-[#FDB913]"
            >
              Accueil
            </Link>

            <span className="text-[#FDB913]">/</span>

            <span className="text-[#FDB913]">Contact</span>
          </div>
        </div>
      </section>

      {/* CONTACT PRINCIPAL */}
      <section className="px-5 py-20 sm:px-8 lg:px-[8%]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#C08A00]">
              Parlons ensemble
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Nous sommes à votre écoute
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
              N'hésitez pas à nous contacter pour toute information concernant
              nos plats, nos services ou vos événements.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
            {/* INFORMATIONS */}
            <div className="space-y-6 lg:col-span-2">
              <div className="rounded-2xl bg-[#17130D] p-8 text-white shadow-xl">
                <h3 className="mb-7 text-2xl font-bold">Nos coordonnées</h3>

                <div className="space-y-7">
                  <div>
                    <p className="mb-2 text-sm font-bold text-[#FDB913]">
                      Notre adresse
                    </p>
                    <p className="text-sm leading-6 text-gray-300">
                      Adresse du restaurant à renseigner.
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 text-sm font-bold text-[#FDB913]">
                      Téléphone
                    </p>
                    <p className="text-sm text-gray-300">
                      Numéro de téléphone à renseigner.
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 text-sm font-bold text-[#FDB913]">
                      Adresse email
                    </p>
                    <p className="break-all text-sm text-gray-300">
                      Email du restaurant à renseigner.
                    </p>
                  </div>
                </div>

                <div className="mt-9 border-t border-white/10 pt-7">
                  <p className="mb-3 font-semibold text-[#FDB913]">
                    Suivez notre actualité
                  </p>

                  <p className="text-sm leading-6 text-gray-400">
                    Retrouvez prochainement nos réseaux sociaux pour découvrir
                    nos nouveautés et nos offres spéciales.
                  </p>

                  {/* Ajouter ici les liens vers les réseaux sociaux */}
                </div>
              </div>

              {/* HORAIRES */}
              <div className="rounded-2xl border border-[#E8DCC5] bg-white p-8">
                <h3 className="mb-6 text-xl font-bold">Nos horaires</h3>

                <div className="space-y-4 text-sm">
                  <div className="flex justify-between gap-3 border-b border-gray-100 pb-3">
                    <span className="font-medium">Lundi - Vendredi</span>
                    <span className="text-gray-500">À renseigner</span>
                  </div>

                  <div className="flex justify-between gap-3 border-b border-gray-100 pb-3">
                    <span className="font-medium">Samedi</span>
                    <span className="text-gray-500">À renseigner</span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="font-medium">Dimanche</span>
                    <span className="text-gray-500">À renseigner</span>
                  </div>
                </div>
              </div>
            </div>

            {/* FORMULAIRE */}
            <div className="rounded-2xl border border-[#E8DCC5] bg-white p-6 shadow-sm sm:p-9 lg:col-span-3">
              <h3 className="mb-3 text-2xl font-bold">
                Envoyez-nous un message
              </h3>

              <p className="mb-8 text-sm leading-6 text-gray-500">
                Remplissez le formulaire ci-dessous. Nous serons ravis de
                recevoir votre message.
              </p>

              {success && (
                <div
                  role="status"
                  className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800"
                >
                  Votre message a été préparé avec succès. Le formulaire doit
                  encore être connecté à notre serveur pour que nous puissions
                  le recevoir.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Votre nom
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Votre nom complet"
                      required
                      className="w-full rounded-lg border border-gray-200 bg-[#FBF7EF] px-4 py-3 text-sm outline-none transition focus:border-[#C08A00] focus:ring-2 focus:ring-[#FDB913]/20"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Votre email
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="exemple@email.com"
                      required
                      className="w-full rounded-lg border border-gray-200 bg-[#FBF7EF] px-4 py-3 text-sm outline-none transition focus:border-[#C08A00] focus:ring-2 focus:ring-[#FDB913]/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Sujet du message
                  </label>

                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Ex : Demande de renseignement"
                    required
                    className="w-full rounded-lg border border-gray-200 bg-[#FBF7EF] px-4 py-3 text-sm outline-none transition focus:border-[#C08A00] focus:ring-2 focus:ring-[#FDB913]/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Votre message
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    placeholder="Écrivez votre message ici..."
                    required
                    className="w-full resize-none rounded-lg border border-gray-200 bg-[#FBF7EF] px-4 py-3 text-sm outline-none transition focus:border-[#C08A00] focus:ring-2 focus:ring-[#FDB913]/20"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#FDB913] px-6 py-4 text-sm font-bold text-[#17130D] transition duration-300 hover:bg-[#E5A400] sm:w-auto"
                >
                  Envoyer mon message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION FINALE */}
      <section className="bg-[#17130D] px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[3px] text-[#FDB913]">
            Savana Restaurant
          </span>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Nous avons hâte de vous accueillir !
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-400 sm:text-base">
            Venez partager avec nous un moment de convivialité autour de saveurs
            authentiques et d'une cuisine préparée avec passion.
          </p>

          <Link
            to="/Menu"
            className="mt-8 inline-block rounded-lg bg-[#FDB913] px-8 py-4 text-sm font-bold text-[#17130D] transition hover:bg-[#E5A400]"
          >
            Découvrir notre menu
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Contact;
