const ESPACEMENT_CLIPS_PAR_DEFAUT = 8

const champsTypePanneau = [
  {
    nom: 'epaisseurPanneau',
    titre: 'Épaisseur du panneau',
    unite: 'po',
    description:
      'Détermine automatiquement l’étafoam : panneau 3-4 po → étafoam 3 po; panneau 5-7 po → étafoam 4 po.',
    type: 'select',
    options: [3, 4, 5, 6, 7],
  },
  {
    nom: 'plFondation',
    titre: 'PL fondation',
    unite: 'pi lin.',
    description: 'Longueur de fondation associée à ce type de panneau.',
    pas: '0.01',
  },
  {
    nom: 'plToit',
    titre: 'PL au toit',
    unite: 'pi lin.',
    description: 'Longueur à la toiture associée à ce type de panneau.',
    pas: '0.01',
  },
  {
    nom: 'stackJoint',
    titre: 'Stack joint',
    unite: 'pi lin.',
    description: 'Longueur des joints horizontaux de ce type de panneau.',
    pas: '0.01',
  },
  {
    nom: 'hauteurBatiment',
    titre: 'Hauteur des panneaux',
    unite: 'pi',
    description:
      'Utilisée pour calculer les clips : un clip en haut, un en bas et des clips intermédiaires.',
    pas: '0.01',
  },
  {
    nom: 'panneauxVerticaux',
    titre: 'Panneaux verticaux',
    unite: 'unité',
    description: 'Nombre de panneaux installés verticalement.',
    pas: '1',
  },
  {
    nom: 'panneauxHorizontaux',
    titre: 'Panneaux horizontaux',
    unite: 'unité',
    description: 'Nombre de panneaux installés horizontalement.',
    pas: '1',
  },
  {
    nom: 'nombreJointsVerticaux',
    titre: 'Nombre de joints verticaux',
    unite: 'unité',
    description: 'Nombre de joints verticaux des panneaux horizontaux.',
    pas: '1',
  },
  {
    nom: 'plVerticalPanneauxHorizontaux',
    titre: 'PL vertical – panneaux horizontaux',
    unite: 'pi lin.',
    description: 'Longueur totale des joints verticaux.',
    pas: '0.01',
  },
]

const groupesGlobaux = [
  {
    id: 'ouvertures',
    titre: 'Ouvertures',
    description: 'Mesures générales des portes, fenêtres et ouvertures.',
    champs: [
      {
        nom: 'plOuvertures',
        titre: 'PL des ouvertures',
        unite: 'pi lin.',
        description: 'Périmètre total des ouvertures.',
        pas: '0.01',
      },
      {
        nom: 'plTeteOuvertures',
        titre: 'PL tête des ouvertures',
        unite: 'pi lin.',
        description: 'Longueur supérieure des ouvertures.',
        pas: '0.01',
      },
    ],
  },
  {
    id: 'coins',
    titre: 'Coins',
    description: 'Quantité et longueur des coins concaves et convexes.',
    champs: [
      {
        nom: 'coinsConcaves',
        titre: 'Coins concaves',
        unite: 'unité',
        description: 'Nombre total de coins concaves.',
        pas: '1',
      },
      {
        nom: 'coinsConvexes',
        titre: 'Coins convexes',
        unite: 'unité',
        description: 'Nombre total de coins convexes.',
        pas: '1',
      },
      {
        nom: 'plCoins',
        titre: 'PL de coins',
        unite: 'pi lin.',
        description: 'Longueur totale de tous les coins.',
        pas: '0.01',
      },
    ],
  },
]

const groupeFinition = {
  id: 'finition',
  titre: 'Finition et paramètres',
  description: 'Informations générales utilisées dans les calculs finaux.',
  champs: [
    {
      nom: 'plMoulures',
      titre: 'PL des moulures de finition',
      unite: 'pi lin.',
      description: 'Longueur utilisée pour calculer les vis de finition.',
      pas: '0.01',
    },
    {
      nom: 'margeSecurite',
      titre: 'Marge de sécurité',
      unite: '%',
      description: 'Pourcentage ajouté aux quantités calculées.',
      pas: '0.1',
    },
  ],
}

function creerId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID()
  }

  return `type-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function convertirNombre(valeur) {
  const nombre = Number(valeur)

  return Number.isFinite(nombre) ? nombre : 0
}

function formaterNombre(valeur) {
  return new Intl.NumberFormat('fr-CA', {
    maximumFractionDigits: 2,
  }).format(convertirNombre(valeur))
}

function obtenirLargeurEtafoam(epaisseurPanneau) {
  const epaisseur = convertirNombre(epaisseurPanneau)

  if (epaisseur === 3 || epaisseur === 4) {
    return 3
  }

  if (epaisseur >= 5 && epaisseur <= 7) {
    return 4
  }

  return 3
}

function calculerClipsParPanneau(
  hauteur,
  espacement = ESPACEMENT_CLIPS_PAR_DEFAUT,
) {
  const hauteurNombre = convertirNombre(hauteur)
  const espacementNombre = convertirNombre(espacement)

  if (hauteurNombre <= 0 || espacementNombre <= 0) {
    return 0
  }

  return Math.ceil(hauteurNombre / espacementNombre) + 1
}

function creerTypePanneau(numero = 1) {
  return {
    id: creerId(),
    nomType: `Type de panneau ${numero}`,
    epaisseurPanneau: 3,
    plFondation: 0,
    plToit: 0,
    stackJoint: 0,
    hauteurBatiment: 0,
    panneauxVerticaux: 0,
    panneauxHorizontaux: 0,
    nombreJointsVerticaux: 0,
    plVerticalPanneauxHorizontaux: 0,
  }
}

function TableauGlobal({ groupe, donnees, modifierChamp }) {
  return (
    <section className="etape2-groupe">
      <div className="etape2-groupe-entete">
        <h3>{groupe.titre}</h3>
        <p>{groupe.description}</p>
      </div>

      <div className="etape2-table-wrapper">
        <table className="etape2-table">
          <thead>
            <tr>
              <th>Donnée</th>
              <th>Valeur</th>
              <th>Unité</th>
              <th>Description</th>
            </tr>
          </thead>

          <tbody>
            {groupe.champs.map((champ) => (
              <tr key={champ.nom}>
                <td className="etape2-nom">{champ.titre}</td>

                <td className="etape2-cellule-valeur">
                  <input
                    className="etape2-input"
                    name={champ.nom}
                    type="number"
                    min="0"
                    step={champ.pas}
                    value={donnees[champ.nom]}
                    onChange={modifierChamp}
                  />
                </td>

                <td className="etape2-unite">{champ.unite}</td>

                <td className="etape2-description">
                  {champ.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function TypePanneau({
  type,
  numero,
  nombreTypes,
  modifierType,
  dupliquerType,
  supprimerType,
}) {
  const totalPanneaux =
    convertirNombre(type.panneauxVerticaux) +
    convertirNombre(type.panneauxHorizontaux)

  const largeurEtafoam = obtenirLargeurEtafoam(
    type.epaisseurPanneau,
  )

  const clipsParPanneau = calculerClipsParPanneau(
    type.hauteurBatiment,
  )

  const totalClipsEstime =
    clipsParPanneau * totalPanneaux

  return (
    <section className="etape2-type">
      <div className="etape2-type-entete">
        <div className="etape2-type-identification">
          <span className="etape2-type-numero">
            Type {numero}
          </span>

          <input
            className="etape2-type-nom"
            type="text"
            value={type.nomType}
            onChange={(event) =>
              modifierType(type.id, 'nomType', event.target.value)
            }
            placeholder="Ex. Panneau 3 po vertical"
          />

          <span className="etape2-bulle-info">
            {formaterNombre(totalPanneaux)} panneau(x)
          </span>

          <span className="etape2-bulle-etafoam">
            Étafoam : {largeurEtafoam} po
          </span>

          <span className="etape2-bulle-clips">
            {clipsParPanneau} clip(s)/panneau
            {totalPanneaux > 0 && (
              <> · {formaterNombre(totalClipsEstime)} total</>
            )}
          </span>
        </div>

        <div className="etape2-type-actions">
          <button
            type="button"
            className="etape2-petit-bouton"
            onClick={() => dupliquerType(type.id)}
          >
            Dupliquer
          </button>

          <button
            type="button"
            className="etape2-petit-bouton danger"
            onClick={() => supprimerType(type.id)}
            disabled={nombreTypes === 1}
          >
            Supprimer
          </button>
        </div>
      </div>

      <div className="etape2-table-wrapper">
        <table className="etape2-table">
          <thead>
            <tr>
              <th>Donnée</th>
              <th>Valeur</th>
              <th>Unité</th>
              <th>Description</th>
            </tr>
          </thead>

          <tbody>
            {champsTypePanneau.map((champ) => (
              <tr key={champ.nom}>
                <td className="etape2-nom">{champ.titre}</td>

                <td className="etape2-cellule-valeur">
                  {champ.type === 'select' ? (
                    <select
                      className="etape2-input etape2-select"
                      value={type[champ.nom]}
                      onChange={(event) =>
                        modifierType(
                          type.id,
                          champ.nom,
                          event.target.value,
                        )
                      }
                    >
                      {champ.options.map((option) => (
                        <option key={option} value={option}>
                          {option} po
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      className="etape2-input"
                      type="number"
                      min="0"
                      step={champ.pas}
                      value={type[champ.nom]}
                      onChange={(event) =>
                        modifierType(
                          type.id,
                          champ.nom,
                          event.target.value,
                        )
                      }
                    />
                  )}
                </td>

                <td className="etape2-unite">{champ.unite}</td>

                <td className="etape2-description">
                  {champ.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function Etape2EntreesTechniques({
  donnees,
  modifierDonnees,
  allerEtapePrecedente,
  allerEtapeSuivante,
}) {
  const typesPanneaux =
    donnees.typesPanneaux?.length > 0
      ? donnees.typesPanneaux
      : [creerTypePanneau(1)]

  const modifierType = (id, champ, valeur) => {
    const valeurFinale =
      champ === 'nomType'
        ? valeur
        : valeur === ''
          ? ''
          : Number(valeur)

    modifierDonnees({
      ...donnees,
      typesPanneaux: typesPanneaux.map((type) =>
        type.id === id
          ? {
              ...type,
              [champ]: valeurFinale,
            }
          : type,
      ),
    })
  }

  const ajouterType = () => {
    modifierDonnees({
      ...donnees,
      typesPanneaux: [
        ...typesPanneaux,
        creerTypePanneau(typesPanneaux.length + 1),
      ],
    })
  }

  const dupliquerType = (id) => {
    const typeSource = typesPanneaux.find(
      (type) => type.id === id,
    )

    if (!typeSource) {
      return
    }

    const copie = {
      ...typeSource,
      id: creerId(),
      nomType: `${typeSource.nomType} — copie`,
    }

    const indexSource = typesPanneaux.findIndex(
      (type) => type.id === id,
    )

    const nouveauxTypes = [...typesPanneaux]

    nouveauxTypes.splice(indexSource + 1, 0, copie)

    modifierDonnees({
      ...donnees,
      typesPanneaux: nouveauxTypes,
    })
  }

  const supprimerType = (id) => {
    if (typesPanneaux.length <= 1) {
      return
    }

    modifierDonnees({
      ...donnees,
      typesPanneaux: typesPanneaux.filter(
        (type) => type.id !== id,
      ),
    })
  }

  const modifierChampGlobal = (event) => {
    const { name, value } = event.target

    modifierDonnees({
      ...donnees,
      [name]: value === '' ? '' : Number(value),
    })
  }

  const totaux = typesPanneaux.reduce(
    (total, type) => ({
      plFondation:
        total.plFondation +
        convertirNombre(type.plFondation),

      plToit:
        total.plToit +
        convertirNombre(type.plToit),

      panneauxVerticaux:
        total.panneauxVerticaux +
        convertirNombre(type.panneauxVerticaux),

      panneauxHorizontaux:
        total.panneauxHorizontaux +
        convertirNombre(type.panneauxHorizontaux),
    }),
    {
      plFondation: 0,
      plToit: 0,
      panneauxVerticaux: 0,
      panneauxHorizontaux: 0,
    },
  )

  const totalPanneaux =
    totaux.panneauxVerticaux +
    totaux.panneauxHorizontaux

  const soumettre = (event) => {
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
          font-family: Arial, Helvetica, sans-serif;
          color: #172033;
          background: #f3f5f8;
        }

        button,
        input,
        select {
          font: inherit;
        }

        .etape2-page {
          min-height: 100vh;
          padding-bottom: 30px;
          background:
            linear-gradient(
              180deg,
              #17365d 0,
              #17365d 175px,
              #f3f5f8 175px,
              #f3f5f8 100%
            );
        }

        .etape2-header,
        .etape2-main {
          width: min(1400px, 96%);
          margin: 0 auto;
        }

        .etape2-header {
          padding: 20px 0 18px;
          color: white;
        }

        .etape2-app-name {
          margin: 0 0 4px;
          color: #cfe2f5;
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .etape2-header h1 {
          margin: 0;
          font-size: clamp(1.7rem, 3vw, 2.4rem);
        }

        .etape2-subtitle {
          margin: 5px 0 0;
          color: #dce8f5;
          font-size: 0.86rem;
        }

        .etape2-navigation {
          display: flex;
          align-items: center;
          gap: 7px;
          margin-top: 15px;
        }

        .etape2-step {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #c7d7e7;
          font-size: 0.75rem;
          font-weight: 700;
        }

        .etape2-step-number {
          display: grid;
          width: 25px;
          height: 25px;
          place-items: center;
          border: 1px solid rgba(255, 255, 255, 0.32);
          border-radius: 50%;
        }

        .etape2-step.active {
          color: white;
        }

        .etape2-step.active .etape2-step-number {
          color: #17365d;
          background: white;
          border-color: white;
        }

        .etape2-step.completed .etape2-step-number {
          color: white;
          background: #2f7d5b;
          border-color: #2f7d5b;
        }

        .etape2-step-line {
          width: 30px;
          height: 1px;
          background: rgba(255, 255, 255, 0.28);
        }

        .etape2-carte {
          overflow: hidden;
          background: white;
          border: 1px solid #dde4ec;
          border-radius: 12px;
          box-shadow: 0 12px 32px rgba(17, 43, 72, 0.12);
        }

        .etape2-carte-entete {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 15px 20px;
          border-bottom: 1px solid #e4e9ef;
        }

        .etape2-carte-entete h2 {
          margin: 0 0 3px;
          font-size: 1.2rem;
        }

        .etape2-carte-entete p {
          margin: 0;
          color: #667386;
          font-size: 0.82rem;
        }

        .etape2-badge {
          padding: 6px 10px;
          color: #24577f;
          font-size: 0.7rem;
          font-weight: 800;
          white-space: nowrap;
          background: #e8f2fa;
          border-radius: 999px;
        }

        .etape2-contenu {
          padding: 14px;
        }

        .etape2-resume {
          margin-bottom: 14px;
          padding: 12px;
          background: #f4f8fc;
          border: 1px solid #ccdae8;
          border-radius: 10px;
        }

        .etape2-resume-cartes {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 10px;
        }

        .etape2-resume-carte {
          min-height: 84px;
          padding: 14px 15px;
          background: white;
          border: 1px solid #dbe5ee;
          border-radius: 10px;
          box-shadow: 0 4px 12px rgba(23, 54, 93, 0.05);
        }

        .etape2-resume-carte span {
          display: block;
          color: #667386;
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.03em;
          text-transform: uppercase;
        }

        .etape2-resume-carte strong {
          display: block;
          margin-top: 8px;
          color: #17365d;
          font-size: 1.35rem;
        }

        .etape2-ajouter-zone {
          display: flex;
          justify-content: flex-end;
          margin-bottom: 10px;
        }

        .etape2-ajouter-bouton {
          padding: 8px 12px;
          color: white;
          font-size: 0.76rem;
          font-weight: 800;
          background: #2f7d5b;
          border: none;
          border-radius: 6px;
          cursor: pointer;
        }

        .etape2-ajouter-bouton:hover {
          background: #256448;
        }

        .etape2-type,
        .etape2-groupe {
          overflow: hidden;
          margin-bottom: 12px;
          border: 1px solid #dfe5ec;
          border-radius: 8px;
        }

        .etape2-type-entete {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding: 8px 11px;
          background: #edf4fa;
          border-bottom: 1px solid #d7e1eb;
        }

        .etape2-type-identification {
          display: flex;
          align-items: center;
          flex: 1;
          flex-wrap: wrap;
          gap: 9px;
        }

        .etape2-type-numero {
          color: #17365d;
          font-size: 0.68rem;
          font-weight: 800;
          white-space: nowrap;
        }

        .etape2-type-nom {
          width: min(340px, 100%);
          padding: 6px 8px;
          font-size: 0.76rem;
          font-weight: 700;
          background: white;
          border: 1px solid #b8c8d8;
          border-radius: 5px;
          outline: none;
        }

        .etape2-type-nom:focus {
          border-color: #23669d;
          box-shadow: 0 0 0 2px rgba(35, 102, 157, 0.12);
        }

        .etape2-bulle-info,
        .etape2-bulle-etafoam,
        .etape2-bulle-clips {
          padding: 5px 8px;
          font-size: 0.68rem;
          font-weight: 800;
          white-space: nowrap;
          border-radius: 999px;
        }

        .etape2-bulle-info {
          color: #475569;
          background: #e2e8f0;
        }

        .etape2-bulle-etafoam {
          color: #166534;
          background: #dcfce7;
        }

        .etape2-bulle-clips {
          color: #1d4ed8;
          background: #dbeafe;
        }

        .etape2-type-actions {
          display: flex;
          gap: 6px;
        }

        .etape2-petit-bouton {
          padding: 6px 9px;
          color: #24577f;
          font-size: 0.68rem;
          font-weight: 800;
          background: white;
          border: 1px solid #b8c8d8;
          border-radius: 5px;
          cursor: pointer;
        }

        .etape2-petit-bouton.danger {
          color: #a61b1b;
        }

        .etape2-petit-bouton:disabled {
          cursor: not-allowed;
          opacity: 0.4;
        }

        .etape2-groupe-entete {
          padding: 8px 11px;
          background: #edf4fa;
          border-bottom: 1px solid #d7e1eb;
        }

        .etape2-groupe-entete h3 {
          margin: 0 0 2px;
          color: #17365d;
          font-size: 0.86rem;
        }

        .etape2-groupe-entete p {
          margin: 0;
          color: #607086;
          font-size: 0.68rem;
        }

        .etape2-globaux {
          display: grid;
          grid-template-columns: 0.8fr 1.2fr;
          gap: 12px;
        }

        .etape2-table-wrapper {
          overflow-x: auto;
        }

        .etape2-table {
          width: 100%;
          border-collapse: collapse;
        }

        .etape2-table th {
          padding: 6px 9px;
          color: #405168;
          font-size: 0.61rem;
          text-align: left;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          background: #f8fafc;
          border-bottom: 1px solid #dfe5ec;
        }

        .etape2-table td {
          padding: 5px 9px;
          border-bottom: 1px solid #edf0f3;
        }

        .etape2-table tbody tr:last-child td {
          border-bottom: none;
        }

        .etape2-table tbody tr:hover {
          background: #fbfdff;
        }

        .etape2-nom {
          width: 255px;
          min-width: 190px;
          color: #26364a;
          font-size: 0.74rem;
          font-weight: 750;
        }

        .etape2-cellule-valeur {
          width: 115px;
        }

        .etape2-input {
          width: 100px;
          padding: 5px 7px;
          color: #172033;
          font-size: 0.77rem;
          font-weight: 700;
          text-align: right;
          background: #fff9db;
          border: 1px solid #d5c673;
          border-radius: 5px;
          outline: none;
        }

        .etape2-select {
          cursor: pointer;
          text-align: left;
        }

        .etape2-input:focus {
          background: white;
          border-color: #23669d;
          box-shadow: 0 0 0 2px rgba(35, 102, 157, 0.12);
        }

        .etape2-unite {
          width: 75px;
          color: #5e6c7e;
          font-size: 0.68rem;
          font-weight: 700;
          white-space: nowrap;
        }

        .etape2-description {
          color: #68768a;
          font-size: 0.67rem;
        }

        .etape2-actions {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 17px;
          background: #f8fafc;
          border-top: 1px solid #e4e9ef;
        }

        .etape2-bouton {
          min-width: 165px;
          padding: 9px 14px;
          font-size: 0.8rem;
          font-weight: 800;
          border-radius: 6px;
          cursor: pointer;
        }

        .etape2-bouton.secondaire {
          color: #334155;
          background: white;
          border: 1px solid #cbd5e1;
        }

        .etape2-bouton.principal {
          color: white;
          background: #1f5f99;
          border: 1px solid #1f5f99;
        }

        @media (max-width: 950px) {
          .etape2-globaux,
          .etape2-resume-cartes {
            grid-template-columns: 1fr 1fr;
          }

          .etape2-table {
            min-width: 700px;
          }

          .etape2-type-entete {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (max-width: 650px) {
          .etape2-step-text {
            display: none;
          }

          .etape2-step-line {
            width: 18px;
          }

          .etape2-resume-cartes,
          .etape2-globaux {
            grid-template-columns: 1fr;
          }

          .etape2-carte-entete {
            align-items: flex-start;
            flex-direction: column;
          }

          .etape2-type-identification {
            align-items: stretch;
            flex-direction: column;
          }

          .etape2-type-nom {
            width: 100%;
          }

          .etape2-type-actions {
            width: 100%;
          }

          .etape2-petit-bouton {
            flex: 1;
          }

          .etape2-actions {
            flex-direction: column-reverse;
          }

          .etape2-bouton {
            width: 100%;
          }
        }
      `}</style>

      <div className="etape2-page">
        <header className="etape2-header">
          <p className="etape2-app-name">Styro Distributions</p>

          <h1>REQ initiale</h1>

          <p className="etape2-subtitle">
            Entrées techniques servant aux calculs
          </p>

          <nav
            className="etape2-navigation"
            aria-label="Progression de la requête"
          >
            <div className="etape2-step completed">
              <span className="etape2-step-number">✓</span>
              <span className="etape2-step-text">Projet</span>
            </div>

            <span className="etape2-step-line" />

            <div className="etape2-step active">
              <span className="etape2-step-number">2</span>
              <span className="etape2-step-text">
                Entrées techniques
              </span>
            </div>

            <span className="etape2-step-line" />

            <div className="etape2-step">
              <span className="etape2-step-number">3</span>
              <span className="etape2-step-text">Calculs</span>
            </div>

            <span className="etape2-step-line" />

            <div className="etape2-step">
              <span className="etape2-step-number">4</span>
              <span className="etape2-step-text">Résumé</span>
            </div>
          </nav>
        </header>

        <main className="etape2-main">
          <section className="etape2-carte">
            <div className="etape2-carte-entete">
              <div>
                <h2>Entrées techniques</h2>

                <p>
                  Crée un bloc pour chaque épaisseur ou type de panneau.
                </p>
              </div>

              <span className="etape2-badge">
                Étape 2 sur 4
              </span>
            </div>

            <form onSubmit={soumettre}>
              <div className="etape2-contenu">
                {typesPanneaux.length > 1 && (
                  <section className="etape2-resume">
                    <div className="etape2-resume-cartes">
                      <article className="etape2-resume-carte">
                        <span>Types de panneaux</span>
                        <strong>{typesPanneaux.length}</strong>
                      </article>

                      <article className="etape2-resume-carte">
                        <span>PL fondation total</span>

                        <strong>
                          {formaterNombre(totaux.plFondation)} pi
                        </strong>
                      </article>

                      <article className="etape2-resume-carte">
                        <span>PL au toit total</span>

                        <strong>
                          {formaterNombre(totaux.plToit)} pi
                        </strong>
                      </article>

                      <article className="etape2-resume-carte">
                        <span>Panneaux total</span>

                        <strong>
                          {formaterNombre(totalPanneaux)}
                        </strong>
                      </article>
                    </div>
                  </section>
                )}

                <div className="etape2-ajouter-zone">
                  <button
                    type="button"
                    className="etape2-ajouter-bouton"
                    onClick={ajouterType}
                  >
                    + Ajouter un type de panneau
                  </button>
                </div>

                {typesPanneaux.map((type, index) => (
                  <TypePanneau
                    key={type.id}
                    type={type}
                    numero={index + 1}
                    nombreTypes={typesPanneaux.length}
                    modifierType={modifierType}
                    dupliquerType={dupliquerType}
                    supprimerType={supprimerType}
                  />
                ))}

                <div className="etape2-globaux">
                  {groupesGlobaux.map((groupe) => (
                    <TableauGlobal
                      key={groupe.id}
                      groupe={groupe}
                      donnees={donnees}
                      modifierChamp={modifierChampGlobal}
                    />
                  ))}
                </div>

                <TableauGlobal
                  groupe={groupeFinition}
                  donnees={donnees}
                  modifierChamp={modifierChampGlobal}
                />
              </div>

              <div className="etape2-actions">
                <button
                  type="button"
                  className="etape2-bouton secondaire"
                  onClick={allerEtapePrecedente}
                >
                  ← Étape précédente
                </button>

                <button
                  type="submit"
                  className="etape2-bouton principal"
                >
                  Calculer la quincaillerie →
                </button>
              </div>
            </form>
          </section>
        </main>
      </div>
    </>
  )
}

export default Etape2EntreesTechniques