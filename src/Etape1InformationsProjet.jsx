function Etape1InformationsProjet({
  donnees,
  modifierDonnees,
  allerEtapeSuivante,
}) {
  const handleChange = (event) => {
    const { name, value } = event.target

    modifierDonnees({
      ...donnees,
      [name]: value,
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    allerEtapeSuivante()
  }

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          min-width: 320px;
          min-height: 100vh;
          font-family:
            Arial,
            Helvetica,
            sans-serif;
          color: #172033;
          background: #f3f5f8;
        }

        button,
        input,
        textarea {
          font: inherit;
        }

        .etape1-page {
          min-height: 100vh;
          padding-bottom: 50px;
          background:
            linear-gradient(
              180deg,
              #17365d 0,
              #17365d 225px,
              #f3f5f8 225px,
              #f3f5f8 100%
            );
        }

        .etape1-header {
          width: min(1180px, 92%);
          margin: 0 auto;
          padding: 34px 0 28px;
          color: white;
        }

        .etape1-app-name {
          margin: 0 0 8px;
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #cfe2f5;
        }

        .etape1-header h1 {
          margin: 0;
          font-size: clamp(2rem, 4vw, 3rem);
        }

        .etape1-subtitle {
          margin: 10px 0 0;
          color: #dce8f5;
        }

        .etape1-navigation {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 28px;
        }

        .etape1-step {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #c7d7e7;
          font-size: 0.86rem;
          font-weight: 700;
        }

        .etape1-step.active {
          color: white;
        }

        .etape1-step-number {
          display: grid;
          width: 30px;
          height: 30px;
          place-items: center;
          border: 1px solid rgba(255, 255, 255, 0.32);
          border-radius: 50%;
        }

        .etape1-step.active .etape1-step-number {
          color: #17365d;
          background: white;
          border-color: white;
        }

        .etape1-step-line {
          width: 45px;
          height: 1px;
          background: rgba(255, 255, 255, 0.28);
        }

        .etape1-main {
          width: min(1180px, 92%);
          margin: 0 auto;
        }

        .etape1-card {
          overflow: hidden;
          background: white;
          border: 1px solid #dde4ec;
          border-radius: 16px;
          box-shadow: 0 18px 45px rgba(17, 43, 72, 0.13);
        }

        .etape1-card-header {
          display: flex;
          justify-content: space-between;
          gap: 25px;
          padding: 27px 30px;
          border-bottom: 1px solid #e4e9ef;
        }

        .etape1-card-header h2 {
          margin: 0 0 7px;
          font-size: 1.45rem;
        }

        .etape1-card-header p {
          margin: 0;
          color: #667386;
          line-height: 1.5;
        }

        .etape1-badge {
          height: fit-content;
          padding: 8px 12px;
          color: #24577f;
          font-size: 0.78rem;
          font-weight: 800;
          white-space: nowrap;
          background: #e8f2fa;
          border-radius: 999px;
        }

        .etape1-form {
          padding: 30px;
        }

        .etape1-grid {
          display: grid;
          grid-template-columns: 220px minmax(0, 1fr);
          gap: 22px;
        }

        .etape1-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .etape1-field-full {
          grid-column: 1 / -1;
        }

        .etape1-label {
          font-size: 0.91rem;
          font-weight: 750;
          color: #2c3b4e;
        }

        .etape1-required {
          margin-left: 3px;
          color: #b42318;
        }

        .etape1-input,
        .etape1-textarea {
          width: 100%;
          padding: 13px 14px;
          color: #172033;
          background: #ffffff;
          border: 1px solid #c8d1dc;
          border-radius: 8px;
          outline: none;
          transition:
            border-color 0.15s ease,
            box-shadow 0.15s ease;
        }

        .etape1-input:hover,
        .etape1-textarea:hover {
          border-color: #9baabd;
        }

        .etape1-input:focus,
        .etape1-textarea:focus {
          border-color: #23669d;
          box-shadow: 0 0 0 3px rgba(35, 102, 157, 0.13);
        }

        .etape1-textarea {
          min-height: 180px;
          line-height: 1.5;
          resize: vertical;
        }

        .etape1-help {
          margin: 0;
          color: #748195;
          font-size: 0.8rem;
        }

        .etape1-actions {
          display: flex;
          justify-content: flex-end;
          padding: 22px 30px;
          background: #f8fafc;
          border-top: 1px solid #e4e9ef;
        }

        .etape1-next-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-width: 175px;
          padding: 13px 20px;
          color: white;
          font-weight: 800;
          background: #1f5f99;
          border: 1px solid #1f5f99;
          border-radius: 8px;
          cursor: pointer;
          transition:
            background 0.15s ease,
            transform 0.15s ease;
        }

        .etape1-next-button:hover {
          background: #174d7d;
          transform: translateY(-1px);
        }

        .etape1-arrow {
          font-size: 1.15rem;
        }

        @media (max-width: 720px) {
          .etape1-page {
            background:
              linear-gradient(
                180deg,
                #17365d 0,
                #17365d 270px,
                #f3f5f8 270px,
                #f3f5f8 100%
              );
          }

          .etape1-card-header {
            flex-direction: column;
          }

          .etape1-badge {
            align-self: flex-start;
          }

          .etape1-grid {
            grid-template-columns: 1fr;
          }

          .etape1-field-full {
            grid-column: auto;
          }

          .etape1-step-line {
            width: 20px;
          }

          .etape1-step-text {
            display: none;
          }

          .etape1-form,
          .etape1-card-header {
            padding: 22px;
          }

          .etape1-actions {
            padding: 18px 22px;
          }

          .etape1-next-button {
            width: 100%;
          }
        }
      `}</style>

      <div className="etape1-page">
        <header className="etape1-header">
          <p className="etape1-app-name">Styro Distributions</p>
          <h1>REQ initiale</h1>

          <p className="etape1-subtitle">
            Préparation d’une nouvelle requête de projet
          </p>

          <nav className="etape1-navigation" aria-label="Progression">
            <div className="etape1-step active">
              <span className="etape1-step-number">1</span>
              <span className="etape1-step-text">Projet</span>
            </div>

            <span className="etape1-step-line" />

            <div className="etape1-step">
              <span className="etape1-step-number">2</span>
              <span className="etape1-step-text">Entrées techniques</span>
            </div>

            <span className="etape1-step-line" />

            <div className="etape1-step">
              <span className="etape1-step-number">3</span>
              <span className="etape1-step-text">Calculs</span>
            </div>

            <span className="etape1-step-line" />

            <div className="etape1-step">
              <span className="etape1-step-number">4</span>
              <span className="etape1-step-text">Résumé</span>
            </div>
          </nav>
        </header>

        <main className="etape1-main">
          <section className="etape1-card">
            <div className="etape1-card-header">
              <div>
                <h2>Informations du projet</h2>
                <p>
                  Identifie le projet avant de commencer les entrées
                  techniques.
                </p>
              </div>

              <span className="etape1-badge">Étape 1 sur 4</span>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="etape1-form">
                <div className="etape1-grid">
                  <div className="etape1-field">
                    <label className="etape1-label" htmlFor="date">
                      Date
                      <span className="etape1-required">*</span>
                    </label>

                    <input
                      className="etape1-input"
                      id="date"
                      name="date"
                      type="date"
                      value={donnees.date}
                      onChange={handleChange}
                      required
                    />

                    <p className="etape1-help">
                      La date du jour est inscrite automatiquement, mais elle
                      peut être modifiée.
                    </p>
                  </div>

                  <div className="etape1-field">
                    <label className="etape1-label" htmlFor="nomProjet">
                      Nom du projet
                      <span className="etape1-required">*</span>
                    </label>

                    <input
                      className="etape1-input"
                      id="nomProjet"
                      name="nomProjet"
                      type="text"
                      value={donnees.nomProjet}
                      onChange={handleChange}
                      placeholder="Ex. Agrandissement de l’usine ABC"
                      autoComplete="off"
                      required
                    />
                  </div>

                  <div className="etape1-field etape1-field-full">
                    <label className="etape1-label" htmlFor="description">
                      Description et notes
                    </label>

                    <textarea
                      className="etape1-textarea"
                      id="description"
                      name="description"
                      value={donnees.description}
                      onChange={handleChange}
                      placeholder="Inscrire les détails importants, les particularités du projet et les notes à conserver..."
                    />
                  </div>
                </div>
              </div>

              <div className="etape1-actions">
                <button type="submit" className="etape1-next-button">
                  Étape suivante
                  <span className="etape1-arrow">→</span>
                </button>
              </div>
            </form>
          </section>
        </main>
      </div>
    </>
  )
}

export default Etape1InformationsProjet