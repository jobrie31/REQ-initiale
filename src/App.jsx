import { useState } from 'react'
import Etape1InformationsProjet from './Etape1InformationsProjet'
import Etape2EntreesTechniques from './Etape2EntreesTechniques'
import Etape3CalculsQuincaillerie from './Etape3CalculsQuincaillerie'

function obtenirDateLocale() {
  const maintenant = new Date()
  const annee = maintenant.getFullYear()
  const mois = String(maintenant.getMonth() + 1).padStart(2, '0')
  const jour = String(maintenant.getDate()).padStart(2, '0')

  return `${annee}-${mois}-${jour}`
}

function App() {
  const [etapeActuelle, setEtapeActuelle] = useState(1)

  const [requete, setRequete] = useState({
    informationsProjet: {
      date: obtenirDateLocale(),
      nomProjet: '',
      description: '',
    },

    entreesTechniques: {
      typesPanneaux: [
        {
          id: 'type-panneau-1',
          nomType: 'Type de panneau 1',
          epaisseurPanneau: 3,
          plFondation: 0,
          plToit: 0,
          stackJoint: 0,
          hauteurBatiment: 0,
          panneauxVerticaux: 0,
          panneauxHorizontaux: 0,
          nombreJointsVerticaux: 0,
          plVerticalPanneauxHorizontaux: 0,
        },
      ],

      plOuvertures: 0,
      plTeteOuvertures: 0,

      coinsConcaves: 0,
      coinsConvexes: 0,
      plCoins: 0,

      plMoulures: 0,
      margeSecurite: 0,
    },

    parametresCalculs: {
      espacementClips: 8,

      etafoamCouverture: 50,

      membraneCouverture: 75,
      membraneFondationLargeur: 9,
      membraneTeteOuverturesLargeur: 12,
      membraneCoinsLargeur: 9,
      membraneVerticalOuverturesLargeur: 9,
      membraneVerticalPanneauxLargeur: 6,
      membraneStackLargeur: 9,

      butyleCouverture: 8,
      butyleFondationCordons: 2,
      butyleToitureCordons: 2,
      butyleOuverturesCordons: 1,
      butyleCoinsCordons: 2,
      butyleVerticalCordons: 2,
      butyleStackCordons: 2,
      butyleParCaisse: 24,

      adfastCouverture: 15,
      adfastParCaisse: 25,

      urethaneToitureCouverture: 12,
      urethaneOuverturesCouverture: 12,
      urethaneCoinsCouverture: 12,
      urethaneVerticalCouverture: 15,
      urethaneParCaisse: 12,

      visBarrerParPanneau: 2,
      tek2CapParPied: 1,
      tek2FinitionParPied: 1,

      typeStructure: 'petite',
      tek3ParPanneau: 4,
      tek5ParPanneau: 4,
    },

    resultatsCalculs: null,
  })

  const modifierInformationsProjet = (nouvellesDonnees) => {
    setRequete((ancienneRequete) => ({
      ...ancienneRequete,
      informationsProjet: nouvellesDonnees,
    }))
  }

  const modifierEntreesTechniques = (nouvellesDonnees) => {
    setRequete((ancienneRequete) => ({
      ...ancienneRequete,
      entreesTechniques: nouvellesDonnees,
    }))
  }

  const modifierParametresCalculs = (nouveauxParametres) => {
    setRequete((ancienneRequete) => ({
      ...ancienneRequete,
      parametresCalculs: nouveauxParametres,
    }))
  }

  const ouvrirResume = (resultats) => {
    setRequete((ancienneRequete) => ({
      ...ancienneRequete,
      resultatsCalculs: resultats,
    }))

    setEtapeActuelle(4)
  }

  if (etapeActuelle === 1) {
    return (
      <Etape1InformationsProjet
        donnees={requete.informationsProjet}
        modifierDonnees={modifierInformationsProjet}
        allerEtapeSuivante={() => setEtapeActuelle(2)}
      />
    )
  }

  if (etapeActuelle === 2) {
    return (
      <Etape2EntreesTechniques
        donnees={requete.entreesTechniques}
        modifierDonnees={modifierEntreesTechniques}
        allerEtapePrecedente={() => setEtapeActuelle(1)}
        allerEtapeSuivante={() => setEtapeActuelle(3)}
      />
    )
  }

  if (etapeActuelle === 3) {
    return (
      <Etape3CalculsQuincaillerie
        entrees={requete.entreesTechniques}
        parametres={requete.parametresCalculs}
        modifierParametres={modifierParametresCalculs}
        allerEtapePrecedente={() => setEtapeActuelle(2)}
        allerEtapeSuivante={ouvrirResume}
      />
    )
  }

  const resultats = requete.resultatsCalculs

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
          color: #172033;
          background: #f3f5f8;
        }

        .resume-temporaire {
          display: grid;
          min-height: 100vh;
          place-items: center;
          padding: 30px;
        }

        .resume-temporaire-card {
          width: min(760px, 100%);
          padding: 32px;
          background: white;
          border: 1px solid #dde4ec;
          border-radius: 14px;
          box-shadow: 0 15px 35px rgba(17, 43, 72, 0.1);
        }

        .resume-temporaire-card h1 {
          margin-top: 0;
          color: #17365d;
        }

        .resume-temporaire-card p {
          color: #64748b;
          line-height: 1.6;
        }

        .resume-mini-grid {
          display: grid;
          grid-template-columns: repeat(
            auto-fit,
            minmax(145px, 1fr)
          );
          gap: 10px;
          margin: 22px 0;
        }

        .resume-mini-card {
          padding: 15px;
          background: #f5f8fb;
          border: 1px solid #dbe5ee;
          border-radius: 8px;
        }

        .resume-mini-card span {
          display: block;
          color: #64748b;
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
        }

        .resume-mini-card strong {
          display: block;
          margin-top: 6px;
          color: #17365d;
          font-size: 1.2rem;
        }

        .resume-temporaire-card button {
          padding: 11px 17px;
          color: white;
          font-weight: 700;
          background: #1f5f99;
          border: none;
          border-radius: 8px;
          cursor: pointer;
        }
      `}</style>

      <div className="resume-temporaire">
        <div className="resume-temporaire-card">
          <h1>Étape 4 — Résumé</h1>

          <p>
            Les calculs sont conservés. La vraie page de résumé sera
            créée à la prochaine étape.
          </p>

          {resultats && (
            <div className="resume-mini-grid">
              <article className="resume-mini-card">
                <span>Total panneaux</span>
                <strong>{resultats.totalPanneaux}</strong>
              </article>

              <article className="resume-mini-card">
                <span>Total clips</span>
                <strong>{resultats.totalClips}</strong>
              </article>

              <article className="resume-mini-card">
                <span>Braquettes par coin</span>
                <strong>{resultats.braquettes.parCoin}</strong>
              </article>

              {resultats.etafoam.largeur3.rouleaux > 0 && (
                <article className="resume-mini-card">
                  <span>Étafoam 3 po</span>

                  <strong>
                    {resultats.etafoam.largeur3.rouleaux}
                  </strong>
                </article>
              )}

              {resultats.etafoam.largeur4.rouleaux > 0 && (
                <article className="resume-mini-card">
                  <span>Étafoam 4 po</span>

                  <strong>
                    {resultats.etafoam.largeur4.rouleaux}
                  </strong>
                </article>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => setEtapeActuelle(3)}
          >
            Retour aux calculs
          </button>
        </div>
      </div>
    </>
  )
}

export default App