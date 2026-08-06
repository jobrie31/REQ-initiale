function convertirNombre(valeur) {
  const nombre = Number(valeur)

  return Number.isFinite(nombre) ? nombre : 0
}

function arrondirSuperieur(valeur) {
  return Math.ceil(Math.max(convertirNombre(valeur), 0))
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

function normaliserEspacementClips(valeur) {
  const espacement = convertirNombre(valeur)

  if (espacement < 8) {
    return 8
  }

  if (espacement > 10) {
    return 10
  }

  return espacement
}

function calculerClipsParPanneau(hauteur, espacement) {
  const hauteurNombre = convertirNombre(hauteur)
  const espacementValide = normaliserEspacementClips(espacement)

  if (hauteurNombre <= 0) {
    return 0
  }

  return Math.ceil(hauteurNombre / espacementValide) + 1
}

function calculerCaisses(quantite, quantiteParCaisse) {
  const emballage = convertirNombre(quantiteParCaisse)

  if (emballage <= 0) {
    return 0
  }

  return arrondirSuperieur(
    convertirNombre(quantite) / emballage,
  )
}

function ControleParametre({
  controle,
  parametres,
  modifierParametre,
}) {
  if (controle.type === 'select') {
    return (
      <label className="etape3-controle">
        <span>{controle.label}</span>

        <select
          name={controle.nom}
          value={parametres[controle.nom]}
          onChange={modifierParametre}
        >
          {controle.options.map((option) => (
            <option key={option.valeur} value={option.valeur}>
              {option.texte}
            </option>
          ))}
        </select>
      </label>
    )
  }

  return (
    <label className="etape3-controle">
      <span>{controle.label}</span>

      <div className="etape3-input-unite">
        <input
          name={controle.nom}
          type="number"
          min={controle.min ?? 0}
          max={controle.max}
          step={controle.pas || '0.01'}
          value={parametres[controle.nom]}
          onChange={modifierParametre}
        />

        {controle.unite && <small>{controle.unite}</small>}
      </div>
    </label>
  )
}

function TableauCalcul({
  titre,
  description,
  lignes,
  parametres,
  modifierParametre,
}) {
  return (
    <section className="etape3-groupe">
      <div className="etape3-groupe-header">
        <h3>{titre}</h3>
        <p>{description}</p>
      </div>

      <div className="etape3-table-wrapper">
        <table className="etape3-table">
          <thead>
            <tr>
              <th>Produit / utilisation</th>
              <th>Base</th>
              <th>Paramètres</th>
              <th>Résultat</th>
              <th>Caisses</th>
            </tr>
          </thead>

          <tbody>
            {lignes.map((ligne) => (
              <tr key={ligne.id}>
                <td className="etape3-produit">
                  <strong>{ligne.nom}</strong>

                  {ligne.note && <small>{ligne.note}</small>}
                </td>

                <td className="etape3-base">
                  {formaterNombre(ligne.base)}
                  <span>{ligne.uniteBase}</span>
                </td>

                <td className="etape3-parametres">
                  {ligne.controles?.map((controle) => (
                    <ControleParametre
                      key={controle.nom}
                      controle={controle}
                      parametres={parametres}
                      modifierParametre={modifierParametre}
                    />
                  ))}

                  {!ligne.controles?.length && (
                    <span className="etape3-automatique">
                      {ligne.parametreFixe || 'Automatique'}
                    </span>
                  )}
                </td>

                <td className="etape3-resultat">
                  <strong>{formaterNombre(ligne.resultat)}</strong>
                  <span>{ligne.uniteResultat}</span>
                </td>

                <td className="etape3-caisses">
                  {ligne.caisses === undefined ||
                  ligne.caisses === null ? (
                    '—'
                  ) : (
                    <>
                      <strong>{formaterNombre(ligne.caisses)}</strong>
                      <span>caisse(s)</span>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function TableauClips({
  lignes,
  espacementClips,
  modifierParametre,
}) {
  const totalClips = lignes.reduce(
    (total, ligne) => total + ligne.totalAvecMarge,
    0,
  )

  return (
    <section className="etape3-groupe etape3-groupe-large">
      <div className="etape3-groupe-header etape3-clips-header">
        <div>
          <h3>Clips de panneaux</h3>

          <p>
            Un clip en haut, un en bas et des clips intermédiaires
            selon l’espacement choisi.
          </p>
        </div>

        <label className="etape3-espacement-clips">
          <span>Espacement des clips</span>

          <div>
            <input
              name="espacementClips"
              type="number"
              min="8"
              max="10"
              step="0.5"
              value={espacementClips}
              onChange={modifierParametre}
            />

            <small>pi</small>
          </div>
        </label>
      </div>

      <div className="etape3-table-wrapper">
        <table className="etape3-table etape3-table-clips">
          <thead>
            <tr>
              <th>Type de panneau</th>
              <th>Hauteur</th>
              <th>Panneaux</th>
              <th>Clips par panneau</th>
              <th>Total avant marge</th>
              <th>Total avec marge</th>
            </tr>
          </thead>

          <tbody>
            {lignes.map((ligne) => (
              <tr key={ligne.id}>
                <td className="etape3-produit">
                  <strong>{ligne.nomType}</strong>
                </td>

                <td className="etape3-base">
                  {formaterNombre(ligne.hauteur)}
                  <span>pi</span>
                </td>

                <td className="etape3-base">
                  {formaterNombre(ligne.nombrePanneaux)}
                  <span>panneaux</span>
                </td>

                <td className="etape3-resultat">
                  <strong>
                    {formaterNombre(ligne.clipsParPanneau)}
                  </strong>
                  <span>clips/panneau</span>
                </td>

                <td className="etape3-base">
                  {formaterNombre(ligne.totalAvantMarge)}
                  <span>clips</span>
                </td>

                <td className="etape3-resultat">
                  <strong>
                    {formaterNombre(ligne.totalAvecMarge)}
                  </strong>
                  <span>clips</span>
                </td>
              </tr>
            ))}
          </tbody>

          <tfoot>
            <tr>
              <td colSpan="5">Total des clips</td>

              <td className="etape3-resultat">
                <strong>{formaterNombre(totalClips)}</strong>
                <span>clips</span>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  )
}

function Etape3CalculsQuincaillerie({
  entrees,
  parametres,
  modifierParametres,
  allerEtapePrecedente,
  allerEtapeSuivante,
}) {
  const typesPanneaux = entrees.typesPanneaux ?? []

  const modifierParametre = (event) => {
    const { name, value } = event.target
    const champsTexte = ['typeStructure']

    let valeurFinale =
      value === ''
        ? ''
        : champsTexte.includes(name)
          ? value
          : Number(value)

    if (name === 'espacementClips' && value !== '') {
      valeurFinale = normaliserEspacementClips(value)
    }

    modifierParametres({
      ...parametres,
      [name]: valeurFinale,
    })
  }

  const margePourcentage = convertirNombre(
    entrees.margeSecurite,
  )

  const marge = 1 + margePourcentage / 100

  const calculerQuantite = (
    base,
    multiplicateur = 1,
    couverture = 1,
  ) => {
    const couvertureNombre = convertirNombre(couverture)

    const couvertureValide =
      couvertureNombre > 0 ? couvertureNombre : 1

    return arrondirSuperieur(
      (convertirNombre(base) *
        convertirNombre(multiplicateur) *
        marge) /
        couvertureValide,
    )
  }

  const totauxPanneaux = typesPanneaux.reduce(
    (total, type) => ({
      plFondation:
        total.plFondation +
        convertirNombre(type.plFondation),

      plToit:
        total.plToit +
        convertirNombre(type.plToit),

      stackJoint:
        total.stackJoint +
        convertirNombre(type.stackJoint),

      panneauxVerticaux:
        total.panneauxVerticaux +
        convertirNombre(type.panneauxVerticaux),

      panneauxHorizontaux:
        total.panneauxHorizontaux +
        convertirNombre(type.panneauxHorizontaux),

      nombreJointsVerticaux:
        total.nombreJointsVerticaux +
        convertirNombre(type.nombreJointsVerticaux),

      plVerticalPanneauxHorizontaux:
        total.plVerticalPanneauxHorizontaux +
        convertirNombre(
          type.plVerticalPanneauxHorizontaux,
        ),
    }),
    {
      plFondation: 0,
      plToit: 0,
      stackJoint: 0,
      panneauxVerticaux: 0,
      panneauxHorizontaux: 0,
      nombreJointsVerticaux: 0,
      plVerticalPanneauxHorizontaux: 0,
    },
  )

  const totalPanneaux =
    totauxPanneaux.panneauxVerticaux +
    totauxPanneaux.panneauxHorizontaux

  const espacementClips = normaliserEspacementClips(
    parametres.espacementClips,
  )

  const lignesClips = typesPanneaux.map((type) => {
    const nombrePanneaux =
      convertirNombre(type.panneauxVerticaux) +
      convertirNombre(type.panneauxHorizontaux)

    const clipsParPanneau = calculerClipsParPanneau(
      type.hauteurBatiment,
      espacementClips,
    )

    const totalAvantMarge =
      nombrePanneaux * clipsParPanneau

    const totalAvecMarge = arrondirSuperieur(
      totalAvantMarge * marge,
    )

    return {
      id: type.id,
      nomType: type.nomType,
      hauteur: convertirNombre(type.hauteurBatiment),
      nombrePanneaux,
      clipsParPanneau,
      totalAvantMarge,
      totalAvecMarge,
    }
  })

  const totalClips = lignesClips.reduce(
    (total, ligne) => total + ligne.totalAvecMarge,
    0,
  )

  const plusGrandNombreClipsParPanneau =
    lignesClips.length > 0
      ? Math.max(
          ...lignesClips.map(
            (ligne) => ligne.clipsParPanneau,
          ),
        )
      : 0

  const braquettesParCoin = Math.max(
    plusGrandNombreClipsParPanneau - 2,
    0,
  )

  const braquettesConcaves = calculerQuantite(
    entrees.coinsConcaves,
    braquettesParCoin,
  )

  const braquettesConvexes = calculerQuantite(
    entrees.coinsConvexes,
    braquettesParCoin,
  )

  const repartitionEtafoam = typesPanneaux.reduce(
    (total, type) => {
      const largeur = obtenirLargeurEtafoam(
        type.epaisseurPanneau,
      )

      const cle = largeur === 4 ? 'largeur4' : 'largeur3'

      return {
        ...total,

        [cle]: {
          plFondation:
            total[cle].plFondation +
            convertirNombre(type.plFondation),

          stackJoint:
            total[cle].stackJoint +
            convertirNombre(type.stackJoint),
        },
      }
    },
    {
      largeur3: {
        plFondation: 0,
        stackJoint: 0,
      },

      largeur4: {
        plFondation: 0,
        stackJoint: 0,
      },
    },
  )

  const etafoam3TotalPL =
    repartitionEtafoam.largeur3.plFondation +
    repartitionEtafoam.largeur3.stackJoint

  const etafoam4TotalPL =
    repartitionEtafoam.largeur4.plFondation +
    repartitionEtafoam.largeur4.stackJoint

  const etafoam3Rouleaux =
    etafoam3TotalPL > 0
      ? calculerQuantite(
          etafoam3TotalPL,
          1,
          parametres.etafoamCouverture,
        )
      : 0

  const etafoam4Rouleaux =
    etafoam4TotalPL > 0
      ? calculerQuantite(
          etafoam4TotalPL,
          1,
          parametres.etafoamCouverture,
        )
      : 0

  const lignesEtafoam = []

  if (etafoam3Rouleaux > 0) {
    lignesEtafoam.push({
      id: 'etafoam-3',
      nom: 'Étafoam 3 po',
      note: `Fondation : ${formaterNombre(
        repartitionEtafoam.largeur3.plFondation,
      )} pi | Stack joint : ${formaterNombre(
        repartitionEtafoam.largeur3.stackJoint,
      )} pi`,
      base: etafoam3TotalPL,
      uniteBase: 'pi lin.',
      resultat: etafoam3Rouleaux,
      uniteResultat: 'rouleaux',
      controles: [
        {
          nom: 'etafoamCouverture',
          label: 'Couverture',
          unite: 'pi/rouleau',
          pas: '1',
        },
      ],
    })
  }

  if (etafoam4Rouleaux > 0) {
    lignesEtafoam.push({
      id: 'etafoam-4',
      nom: 'Étafoam 4 po',
      note: `Fondation : ${formaterNombre(
        repartitionEtafoam.largeur4.plFondation,
      )} pi | Stack joint : ${formaterNombre(
        repartitionEtafoam.largeur4.stackJoint,
      )} pi`,
      base: etafoam4TotalPL,
      uniteBase: 'pi lin.',
      resultat: etafoam4Rouleaux,
      uniteResultat: 'rouleaux',
      controles: [
        {
          nom: 'etafoamCouverture',
          label: 'Couverture',
          unite: 'pi/rouleau',
          pas: '1',
        },
      ],
    })
  }

  const plVerticalOuvertures = Math.max(
    convertirNombre(entrees.plOuvertures) -
      convertirNombre(entrees.plTeteOuvertures),
    0,
  )

  const membraneFondation = calculerQuantite(
    totauxPanneaux.plFondation,
    1,
    parametres.membraneCouverture,
  )

  const membraneTeteOuvertures = calculerQuantite(
    entrees.plTeteOuvertures,
    1,
    parametres.membraneCouverture,
  )

  const membraneCoins = calculerQuantite(
    entrees.plCoins,
    1,
    parametres.membraneCouverture,
  )

  const membraneVerticalOuvertures = calculerQuantite(
    plVerticalOuvertures,
    1,
    parametres.membraneCouverture,
  )

  const membraneVerticalPanneaux = calculerQuantite(
    totauxPanneaux.plVerticalPanneauxHorizontaux,
    1,
    parametres.membraneCouverture,
  )

  const membraneStack = calculerQuantite(
    totauxPanneaux.stackJoint,
    1,
    parametres.membraneCouverture,
  )

  const butyleFondation = calculerQuantite(
    totauxPanneaux.plFondation,
    parametres.butyleFondationCordons,
    parametres.butyleCouverture,
  )

  const butyleToiture = calculerQuantite(
    totauxPanneaux.plToit,
    parametres.butyleToitureCordons,
    parametres.butyleCouverture,
  )

  const butyleOuvertures = calculerQuantite(
    entrees.plOuvertures,
    parametres.butyleOuverturesCordons,
    parametres.butyleCouverture,
  )

  const butyleCoins = calculerQuantite(
    entrees.plCoins,
    parametres.butyleCoinsCordons,
    parametres.butyleCouverture,
  )

  const butyleVertical = calculerQuantite(
    totauxPanneaux.plVerticalPanneauxHorizontaux,
    parametres.butyleVerticalCordons,
    parametres.butyleCouverture,
  )

  const butyleStack = calculerQuantite(
    totauxPanneaux.stackJoint,
    parametres.butyleStackCordons,
    parametres.butyleCouverture,
  )

  const butyleTotal =
    butyleFondation +
    butyleToiture +
    butyleOuvertures +
    butyleCoins +
    butyleVertical +
    butyleStack

  const butyleCaisses = calculerCaisses(
    butyleTotal,
    parametres.butyleParCaisse,
  )

  const adfastTotal = calculerQuantite(
    totauxPanneaux.plFondation,
    1,
    parametres.adfastCouverture,
  )

  const adfastCaisses = calculerCaisses(
    adfastTotal,
    parametres.adfastParCaisse,
  )

  const urethaneToiture = calculerQuantite(
    totauxPanneaux.plToit,
    1,
    parametres.urethaneToitureCouverture,
  )

  const urethaneOuvertures = calculerQuantite(
    entrees.plOuvertures,
    1,
    parametres.urethaneOuverturesCouverture,
  )

  const urethaneCoins = calculerQuantite(
    entrees.plCoins,
    1,
    parametres.urethaneCoinsCouverture,
  )

  const urethaneVertical = calculerQuantite(
    totauxPanneaux.plVerticalPanneauxHorizontaux,
    1,
    parametres.urethaneVerticalCouverture,
  )

  const urethaneTotal =
    urethaneToiture +
    urethaneOuvertures +
    urethaneCoins +
    urethaneVertical

  const urethaneCaisses = calculerCaisses(
    urethaneTotal,
    parametres.urethaneParCaisse,
  )

  const visBarrer = calculerQuantite(
    totalPanneaux,
    parametres.visBarrerParPanneau,
  )

  const tek2Cap = calculerQuantite(
    totauxPanneaux.plToit,
    parametres.tek2CapParPied,
  )

  const tek2Finition = calculerQuantite(
    entrees.plMoulures,
    parametres.tek2FinitionParPied,
  )

  const tek3 =
    parametres.typeStructure === 'petite'
      ? calculerQuantite(
          totauxPanneaux.panneauxVerticaux,
          parametres.tek3ParPanneau,
        )
      : 0

  const tek5 =
    parametres.typeStructure === 'grosse'
      ? calculerQuantite(
          totauxPanneaux.panneauxVerticaux,
          parametres.tek5ParPanneau,
        )
      : 0

  const optionsMembrane = [
    { valeur: 3, texte: '3 po' },
    { valeur: 4, texte: '4 po' },
    { valeur: 6, texte: '6 po' },
    { valeur: 9, texte: '9 po' },
    { valeur: 12, texte: '12 po' },
    { valeur: 18, texte: '18 po' },
    { valeur: 36, texte: '36 po' },
  ]

  const tableaux = [
    {
      titre: 'Braquettes de coins',
      description:
        'Le taux automatique correspond au plus grand nombre de clips par panneau moins 2.',
      lignes: [
        {
          id: 'braquettes-concaves',
          nom: 'Braquettes – coins concaves',
          note: `${plusGrandNombreClipsParPanneau} clips par panneau − 2`,
          base: entrees.coinsConcaves,
          uniteBase: 'coins',
          resultat: braquettesConcaves,
          uniteResultat: 'braquettes',
          parametreFixe: `${braquettesParCoin} par coin`,
        },
        {
          id: 'braquettes-convexes',
          nom: 'Braquettes – coins convexes',
          note: `${plusGrandNombreClipsParPanneau} clips par panneau − 2`,
          base: entrees.coinsConvexes,
          uniteBase: 'coins',
          resultat: braquettesConvexes,
          uniteResultat: 'braquettes',
          parametreFixe: `${braquettesParCoin} par coin`,
        },
      ],
    },

    ...(lignesEtafoam.length > 0
      ? [
          {
            titre: 'Étafoam automatique',
            description:
              'Panneaux 3-4 po → étafoam 3 po. Panneaux 5-7 po → étafoam 4 po.',
            lignes: lignesEtafoam,
          },
        ]
      : []),

    {
      titre: 'Membranes',
      description:
        'Rouleaux selon l’utilisation et la largeur choisie.',
      lignes: [
        {
          id: 'membrane-fondation',
          nom: 'Membrane – fondation',
          base: totauxPanneaux.plFondation,
          uniteBase: 'pi lin.',
          resultat: membraneFondation,
          uniteResultat: 'rouleaux',
          controles: [
            {
              nom: 'membraneFondationLargeur',
              label: 'Largeur',
              type: 'select',
              options: optionsMembrane,
            },
            {
              nom: 'membraneCouverture',
              label: 'Couverture',
              unite: 'pi/rouleau',
              pas: '1',
            },
          ],
        },
        {
          id: 'membrane-tete',
          nom: 'Membrane – tête des ouvertures',
          base: entrees.plTeteOuvertures,
          uniteBase: 'pi lin.',
          resultat: membraneTeteOuvertures,
          uniteResultat: 'rouleaux',
          controles: [
            {
              nom: 'membraneTeteOuverturesLargeur',
              label: 'Largeur',
              type: 'select',
              options: optionsMembrane,
            },
            {
              nom: 'membraneCouverture',
              label: 'Couverture',
              unite: 'pi/rouleau',
              pas: '1',
            },
          ],
        },
        {
          id: 'membrane-coins',
          nom: 'Membrane – coins',
          base: entrees.plCoins,
          uniteBase: 'pi lin.',
          resultat: membraneCoins,
          uniteResultat: 'rouleaux',
          controles: [
            {
              nom: 'membraneCoinsLargeur',
              label: 'Largeur',
              type: 'select',
              options: optionsMembrane,
            },
            {
              nom: 'membraneCouverture',
              label: 'Couverture',
              unite: 'pi/rouleau',
              pas: '1',
            },
          ],
        },
        {
          id: 'membrane-vertical-ouvertures',
          nom: 'Membrane – vertical des ouvertures',
          base: plVerticalOuvertures,
          uniteBase: 'pi lin.',
          resultat: membraneVerticalOuvertures,
          uniteResultat: 'rouleaux',
          controles: [
            {
              nom: 'membraneVerticalOuverturesLargeur',
              label: 'Largeur',
              type: 'select',
              options: optionsMembrane,
            },
            {
              nom: 'membraneCouverture',
              label: 'Couverture',
              unite: 'pi/rouleau',
              pas: '1',
            },
          ],
        },
        {
          id: 'membrane-vertical-panneaux',
          nom: 'Membrane – vertical panneaux horizontaux',
          base: totauxPanneaux.plVerticalPanneauxHorizontaux,
          uniteBase: 'pi lin.',
          resultat: membraneVerticalPanneaux,
          uniteResultat: 'rouleaux',
          controles: [
            {
              nom: 'membraneVerticalPanneauxLargeur',
              label: 'Largeur',
              type: 'select',
              options: optionsMembrane,
            },
            {
              nom: 'membraneCouverture',
              label: 'Couverture',
              unite: 'pi/rouleau',
              pas: '1',
            },
          ],
        },
        {
          id: 'membrane-stack',
          nom: 'Membrane – stack joint',
          base: totauxPanneaux.stackJoint,
          uniteBase: 'pi lin.',
          resultat: membraneStack,
          uniteResultat: 'rouleaux',
          controles: [
            {
              nom: 'membraneStackLargeur',
              label: 'Largeur',
              type: 'select',
              options: optionsMembrane,
            },
            {
              nom: 'membraneCouverture',
              label: 'Couverture',
              unite: 'pi/rouleau',
              pas: '1',
            },
          ],
        },
      ],
    },
    {
      titre: 'Scellants',
      description:
        'Butyle et Adfast avec calcul automatique des caisses.',
      lignes: [
        {
          id: 'butyle-fondation',
          nom: 'Butyle – fondation',
          base: totauxPanneaux.plFondation,
          uniteBase: 'pi lin.',
          resultat: butyleFondation,
          uniteResultat: 'tubes',
          controles: [
            {
              nom: 'butyleFondationCordons',
              label: 'Cordons',
              unite: 'cordon(s)',
              pas: '1',
            },
            {
              nom: 'butyleCouverture',
              label: 'Couverture',
              unite: 'pi/tube',
              pas: '0.1',
            },
          ],
        },
        {
          id: 'butyle-toiture',
          nom: 'Butyle – toiture',
          base: totauxPanneaux.plToit,
          uniteBase: 'pi lin.',
          resultat: butyleToiture,
          uniteResultat: 'tubes',
          controles: [
            {
              nom: 'butyleToitureCordons',
              label: 'Cordons',
              unite: 'cordon(s)',
              pas: '1',
            },
            {
              nom: 'butyleCouverture',
              label: 'Couverture',
              unite: 'pi/tube',
              pas: '0.1',
            },
          ],
        },
        {
          id: 'butyle-ouvertures',
          nom: 'Butyle – ouvertures',
          base: entrees.plOuvertures,
          uniteBase: 'pi lin.',
          resultat: butyleOuvertures,
          uniteResultat: 'tubes',
          controles: [
            {
              nom: 'butyleOuverturesCordons',
              label: 'Cordons',
              unite: 'cordon(s)',
              pas: '1',
            },
            {
              nom: 'butyleCouverture',
              label: 'Couverture',
              unite: 'pi/tube',
              pas: '0.1',
            },
          ],
        },
        {
          id: 'butyle-coins',
          nom: 'Butyle – coins',
          base: entrees.plCoins,
          uniteBase: 'pi lin.',
          resultat: butyleCoins,
          uniteResultat: 'tubes',
          controles: [
            {
              nom: 'butyleCoinsCordons',
              label: 'Cordons',
              unite: 'cordon(s)',
              pas: '1',
            },
            {
              nom: 'butyleCouverture',
              label: 'Couverture',
              unite: 'pi/tube',
              pas: '0.1',
            },
          ],
        },
        {
          id: 'butyle-vertical',
          nom: 'Butyle – vertical panneaux horizontaux',
          base: totauxPanneaux.plVerticalPanneauxHorizontaux,
          uniteBase: 'pi lin.',
          resultat: butyleVertical,
          uniteResultat: 'tubes',
          controles: [
            {
              nom: 'butyleVerticalCordons',
              label: 'Cordons',
              unite: 'cordon(s)',
              pas: '1',
            },
            {
              nom: 'butyleCouverture',
              label: 'Couverture',
              unite: 'pi/tube',
              pas: '0.1',
            },
          ],
        },
        {
          id: 'butyle-stack',
          nom: 'Butyle – stack joint',
          base: totauxPanneaux.stackJoint,
          uniteBase: 'pi lin.',
          resultat: butyleStack,
          uniteResultat: 'tubes',
          controles: [
            {
              nom: 'butyleStackCordons',
              label: 'Cordons',
              unite: 'cordon(s)',
              pas: '1',
            },
            {
              nom: 'butyleCouverture',
              label: 'Couverture',
              unite: 'pi/tube',
              pas: '0.1',
            },
          ],
        },
        {
          id: 'butyle-total',
          nom: 'Total butyle',
          base: butyleTotal,
          uniteBase: 'tubes',
          resultat: butyleTotal,
          uniteResultat: 'tubes',
          caisses: butyleCaisses,
          controles: [
            {
              nom: 'butyleParCaisse',
              label: 'Emballage',
              unite: 'tubes/caisse',
              pas: '1',
            },
          ],
        },
        {
          id: 'adfast',
          nom: 'Adfast',
          base: totauxPanneaux.plFondation,
          uniteBase: 'pi lin.',
          resultat: adfastTotal,
          uniteResultat: 'tubes',
          caisses: adfastCaisses,
          controles: [
            {
              nom: 'adfastCouverture',
              label: 'Couverture',
              unite: 'pi/tube',
              pas: '0.1',
            },
            {
              nom: 'adfastParCaisse',
              label: 'Emballage',
              unite: 'tubes/caisse',
              pas: '1',
            },
          ],
        },
      ],
    },
    {
      titre: 'Uréthane',
      description: 'Calcul des cannes et des caisses.',
      lignes: [
        {
          id: 'urethane-toiture',
          nom: 'Uréthane – toiture',
          base: totauxPanneaux.plToit,
          uniteBase: 'pi lin.',
          resultat: urethaneToiture,
          uniteResultat: 'cannes',
          controles: [
            {
              nom: 'urethaneToitureCouverture',
              label: 'Couverture',
              unite: 'pi/canne',
              pas: '0.1',
            },
          ],
        },
        {
          id: 'urethane-ouvertures',
          nom: 'Uréthane – ouvertures',
          base: entrees.plOuvertures,
          uniteBase: 'pi lin.',
          resultat: urethaneOuvertures,
          uniteResultat: 'cannes',
          controles: [
            {
              nom: 'urethaneOuverturesCouverture',
              label: 'Couverture',
              unite: 'pi/canne',
              pas: '0.1',
            },
          ],
        },
        {
          id: 'urethane-coins',
          nom: 'Uréthane – coins',
          base: entrees.plCoins,
          uniteBase: 'pi lin.',
          resultat: urethaneCoins,
          uniteResultat: 'cannes',
          controles: [
            {
              nom: 'urethaneCoinsCouverture',
              label: 'Couverture',
              unite: 'pi/canne',
              pas: '0.1',
            },
          ],
        },
        {
          id: 'urethane-vertical',
          nom: 'Uréthane – vertical panneaux horizontaux',
          base: totauxPanneaux.plVerticalPanneauxHorizontaux,
          uniteBase: 'pi lin.',
          resultat: urethaneVertical,
          uniteResultat: 'cannes',
          controles: [
            {
              nom: 'urethaneVerticalCouverture',
              label: 'Couverture',
              unite: 'pi/canne',
              pas: '0.1',
            },
          ],
        },
        {
          id: 'urethane-total',
          nom: 'Total uréthane',
          base: urethaneTotal,
          uniteBase: 'cannes',
          resultat: urethaneTotal,
          uniteResultat: 'cannes',
          caisses: urethaneCaisses,
          controles: [
            {
              nom: 'urethaneParCaisse',
              label: 'Emballage',
              unite: 'cannes/caisse',
              pas: '1',
            },
          ],
        },
      ],
    },
    {
      titre: 'Vis',
      description:
        'Fixations calculées selon les panneaux et pieds linéaires.',
      lignes: [
        {
          id: 'vis-barrer',
          nom: 'Vis à barrer les panneaux',
          base: totalPanneaux,
          uniteBase: 'panneaux',
          resultat: visBarrer,
          uniteResultat: 'vis',
          controles: [
            {
              nom: 'visBarrerParPanneau',
              label: 'Taux',
              unite: 'vis/panneau',
              pas: '0.1',
            },
          ],
        },
        {
          id: 'tek2-cap',
          nom: 'Tek 2 #8 5/8 po – cap de fermeture',
          base: totauxPanneaux.plToit,
          uniteBase: 'pi lin.',
          resultat: tek2Cap,
          uniteResultat: 'vis',
          controles: [
            {
              nom: 'tek2CapParPied',
              label: 'Taux',
              unite: 'vis/pi',
              pas: '0.1',
            },
          ],
        },
        {
          id: 'tek2-finition',
          nom: 'Tek 2 couleur – finition',
          base: entrees.plMoulures,
          uniteBase: 'pi lin.',
          resultat: tek2Finition,
          uniteResultat: 'vis',
          controles: [
            {
              nom: 'tek2FinitionParPied',
              label: 'Taux',
              unite: 'vis/pi',
              pas: '0.1',
            },
          ],
        },
        {
          id: 'structure',
          nom: 'Vis de structure',
          base: totauxPanneaux.panneauxVerticaux,
          uniteBase: 'panneaux verticaux',
          resultat:
            parametres.typeStructure === 'petite'
              ? tek3
              : tek5,
          uniteResultat:
            parametres.typeStructure === 'petite'
              ? 'vis Tek 3'
              : 'vis Tek 5',
          controles: [
            {
              nom: 'typeStructure',
              label: 'Structure',
              type: 'select',
              options: [
                {
                  valeur: 'petite',
                  texte: 'Petite structure – Tek 3',
                },
                {
                  valeur: 'grosse',
                  texte: 'Grosse structure – Tek 5',
                },
              ],
            },
            {
              nom:
                parametres.typeStructure === 'petite'
                  ? 'tek3ParPanneau'
                  : 'tek5ParPanneau',
              label: 'Taux',
              unite: 'vis/panneau',
              pas: '0.1',
            },
          ],
        },
      ],
    },
  ]

  const resultats = {
    espacementClips,
    lignesClips,
    totalClips,
    plusGrandNombreClipsParPanneau,
    braquettesParCoin,
    totauxPanneaux,
    totalPanneaux,
    plVerticalOuvertures,

    typesPanneaux: typesPanneaux.map((type) => ({
      ...type,

      largeurEtafoam: obtenirLargeurEtafoam(
        type.epaisseurPanneau,
      ),

      clipsParPanneau: calculerClipsParPanneau(
        type.hauteurBatiment,
        espacementClips,
      ),
    })),

    braquettes: {
      parCoin: braquettesParCoin,
      concaves: braquettesConcaves,
      convexes: braquettesConvexes,
      total: braquettesConcaves + braquettesConvexes,
    },

    etafoam: {
      largeur3: {
        totalPL: etafoam3TotalPL,
        rouleaux: etafoam3Rouleaux,
      },

      largeur4: {
        totalPL: etafoam4TotalPL,
        rouleaux: etafoam4Rouleaux,
      },
    },

    membranes: {
      fondation: membraneFondation,
      teteOuvertures: membraneTeteOuvertures,
      coins: membraneCoins,
      verticalOuvertures: membraneVerticalOuvertures,
      verticalPanneaux: membraneVerticalPanneaux,
      stackJoint: membraneStack,
    },

    butyle: {
      fondation: butyleFondation,
      toiture: butyleToiture,
      ouvertures: butyleOuvertures,
      coins: butyleCoins,
      vertical: butyleVertical,
      stackJoint: butyleStack,
      total: butyleTotal,
      caisses: butyleCaisses,
    },

    adfast: {
      total: adfastTotal,
      caisses: adfastCaisses,
    },

    urethane: {
      toiture: urethaneToiture,
      ouvertures: urethaneOuvertures,
      coins: urethaneCoins,
      vertical: urethaneVertical,
      total: urethaneTotal,
      caisses: urethaneCaisses,
    },

    vis: {
      barrer: visBarrer,
      tek2Cap,
      tek2Finition,
      tek3,
      tek5,
    },
  }

  const soumettre = (event) => {
    event.preventDefault()
    allerEtapeSuivante(resultats)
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

        .etape3-page {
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

        .etape3-header,
        .etape3-main {
          width: min(1450px, 96%);
          margin: 0 auto;
        }

        .etape3-header {
          padding: 20px 0 18px;
          color: white;
        }

        .etape3-app-name {
          margin: 0 0 4px;
          color: #cfe2f5;
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .etape3-header h1 {
          margin: 0;
          font-size: clamp(1.7rem, 3vw, 2.4rem);
        }

        .etape3-subtitle {
          margin: 5px 0 0;
          color: #dce8f5;
          font-size: 0.86rem;
        }

        .etape3-navigation {
          display: flex;
          align-items: center;
          gap: 7px;
          margin-top: 15px;
        }

        .etape3-step {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #c7d7e7;
          font-size: 0.75rem;
          font-weight: 700;
        }

        .etape3-step-number {
          display: grid;
          width: 25px;
          height: 25px;
          place-items: center;
          border: 1px solid rgba(255, 255, 255, 0.32);
          border-radius: 50%;
        }

        .etape3-step.active {
          color: white;
        }

        .etape3-step.active .etape3-step-number {
          color: #17365d;
          background: white;
          border-color: white;
        }

        .etape3-step.completed .etape3-step-number {
          color: white;
          background: #2f7d5b;
          border-color: #2f7d5b;
        }

        .etape3-step-line {
          width: 30px;
          height: 1px;
          background: rgba(255, 255, 255, 0.28);
        }

        .etape3-card {
          overflow: hidden;
          background: white;
          border: 1px solid #dde4ec;
          border-radius: 12px;
          box-shadow: 0 12px 32px rgba(17, 43, 72, 0.12);
        }

        .etape3-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 15px 20px;
          border-bottom: 1px solid #e4e9ef;
        }

        .etape3-card-header h2 {
          margin: 0 0 3px;
          font-size: 1.2rem;
        }

        .etape3-card-header p {
          margin: 0;
          color: #667386;
          font-size: 0.82rem;
        }

        .etape3-badge {
          padding: 6px 10px;
          color: #24577f;
          font-size: 0.7rem;
          font-weight: 800;
          background: #e8f2fa;
          border-radius: 999px;
        }

        .etape3-marge {
          color: #8a6200;
          font-weight: 800;
        }

        .etape3-content {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
          padding: 14px;
          align-items: start;
        }

        .etape3-groupe {
          overflow: hidden;
          border: 1px solid #dfe5ec;
          border-radius: 8px;
        }

        .etape3-groupe-large {
          grid-column: 1 / -1;
        }

        .etape3-groupe-header {
          padding: 9px 12px;
          background: #edf4fa;
          border-bottom: 1px solid #d7e1eb;
        }

        .etape3-groupe-header h3 {
          margin: 0 0 2px;
          color: #17365d;
          font-size: 0.86rem;
        }

        .etape3-groupe-header p {
          margin: 0;
          color: #607086;
          font-size: 0.68rem;
        }

        .etape3-clips-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .etape3-espacement-clips {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .etape3-espacement-clips > span {
          color: #475569;
          font-size: 0.68rem;
          font-weight: 800;
        }

        .etape3-espacement-clips > div {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .etape3-espacement-clips input {
          width: 75px;
          padding: 6px 8px;
          font-size: 0.75rem;
          font-weight: 800;
          text-align: right;
          background: #fff9db;
          border: 1px solid #d5c673;
          border-radius: 5px;
        }

        .etape3-espacement-clips small {
          color: #64748b;
          font-size: 0.67rem;
          font-weight: 800;
        }

        .etape3-table-wrapper {
          overflow-x: auto;
        }

        .etape3-table {
          width: 100%;
          min-width: 680px;
          border-collapse: collapse;
        }

        .etape3-table-clips {
          min-width: 900px;
        }

        .etape3-table th {
          padding: 6px 8px;
          color: #405168;
          font-size: 0.6rem;
          text-align: left;
          text-transform: uppercase;
          background: #f8fafc;
          border-bottom: 1px solid #dfe5ec;
        }

        .etape3-table td {
          padding: 5px 8px;
          vertical-align: middle;
          border-bottom: 1px solid #edf0f3;
        }

        .etape3-table tfoot td {
          color: #17365d;
          font-weight: 800;
          background: #edf4fa;
        }

        .etape3-produit {
          min-width: 180px;
          font-size: 0.7rem;
        }

        .etape3-produit strong,
        .etape3-produit small {
          display: block;
        }

        .etape3-produit small {
          margin-top: 2px;
          color: #758297;
          font-size: 0.59rem;
        }

        .etape3-base,
        .etape3-resultat,
        .etape3-caisses {
          min-width: 78px;
          font-size: 0.7rem;
          white-space: nowrap;
        }

        .etape3-base span,
        .etape3-resultat span,
        .etape3-caisses span {
          display: block;
          color: #728095;
          font-size: 0.59rem;
        }

        .etape3-resultat strong,
        .etape3-caisses strong {
          color: #17365d;
          font-size: 0.87rem;
        }

        .etape3-parametres {
          display: flex;
          min-width: 205px;
          flex-wrap: wrap;
          gap: 5px;
        }

        .etape3-controle {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .etape3-controle > span {
          color: #718096;
          font-size: 0.56rem;
          font-weight: 800;
          text-transform: uppercase;
        }

        .etape3-controle input,
        .etape3-controle select {
          height: 28px;
          padding: 4px 6px;
          color: #172033;
          font-size: 0.68rem;
          font-weight: 700;
          background: #fff9db;
          border: 1px solid #d5c673;
          border-radius: 4px;
          outline: none;
        }

        .etape3-controle input {
          width: 72px;
          text-align: right;
        }

        .etape3-controle select {
          max-width: 180px;
        }

        .etape3-input-unite {
          display: flex;
          align-items: center;
          gap: 3px;
        }

        .etape3-input-unite small {
          max-width: 70px;
          color: #748195;
          font-size: 0.55rem;
        }

        .etape3-automatique {
          padding: 5px 8px;
          color: #166534;
          font-size: 0.67rem;
          font-weight: 800;
          white-space: nowrap;
          background: #dcfce7;
          border-radius: 999px;
        }

        .etape3-actions {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 17px;
          background: #f8fafc;
          border-top: 1px solid #e4e9ef;
        }

        .etape3-button {
          min-width: 165px;
          padding: 9px 14px;
          font-size: 0.8rem;
          font-weight: 800;
          border-radius: 6px;
          cursor: pointer;
        }

        .etape3-button.secondary {
          color: #334155;
          background: white;
          border: 1px solid #cbd5e1;
        }

        .etape3-button.primary {
          color: white;
          background: #1f5f99;
          border: 1px solid #1f5f99;
        }

        @media (max-width: 1200px) {
          .etape3-content {
            grid-template-columns: 1fr;
          }

          .etape3-groupe-large {
            grid-column: auto;
          }
        }

        @media (max-width: 650px) {
          .etape3-step-text {
            display: none;
          }

          .etape3-step-line {
            width: 18px;
          }

          .etape3-card-header,
          .etape3-clips-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .etape3-content {
            padding: 10px;
          }

          .etape3-actions {
            flex-direction: column-reverse;
          }

          .etape3-button {
            width: 100%;
          }
        }
      `}</style>

      <div className="etape3-page">
        <header className="etape3-header">
          <p className="etape3-app-name">Styro Distributions</p>

          <h1>REQ initiale</h1>

          <p className="etape3-subtitle">
            Calcul automatique de la quincaillerie
          </p>

          <nav className="etape3-navigation">
            <div className="etape3-step completed">
              <span className="etape3-step-number">✓</span>
              <span className="etape3-step-text">Projet</span>
            </div>

            <span className="etape3-step-line" />

            <div className="etape3-step completed">
              <span className="etape3-step-number">✓</span>
              <span className="etape3-step-text">
                Entrées techniques
              </span>
            </div>

            <span className="etape3-step-line" />

            <div className="etape3-step active">
              <span className="etape3-step-number">3</span>
              <span className="etape3-step-text">Calculs</span>
            </div>

            <span className="etape3-step-line" />

            <div className="etape3-step">
              <span className="etape3-step-number">4</span>
              <span className="etape3-step-text">Résumé</span>
            </div>
          </nav>
        </header>

        <main className="etape3-main">
          <section className="etape3-card">
            <div className="etape3-card-header">
              <div>
                <h2>Calculs de quincaillerie</h2>

                <p>
                  Les cellules jaunes sont modifiables. Marge appliquée :{' '}
                  <span className="etape3-marge">
                    {formaterNombre(margePourcentage)} %
                  </span>
                </p>
              </div>

              <span className="etape3-badge">
                Étape 3 sur 4
              </span>
            </div>

            <form onSubmit={soumettre}>
              <div className="etape3-content">
                <TableauClips
                  lignes={lignesClips}
                  espacementClips={espacementClips}
                  modifierParametre={modifierParametre}
                />

                {tableaux.map((tableau) => (
                  <TableauCalcul
                    key={tableau.titre}
                    titre={tableau.titre}
                    description={tableau.description}
                    lignes={tableau.lignes}
                    parametres={parametres}
                    modifierParametre={modifierParametre}
                  />
                ))}
              </div>

              <div className="etape3-actions">
                <button
                  type="button"
                  className="etape3-button secondary"
                  onClick={allerEtapePrecedente}
                >
                  ← Entrées techniques
                </button>

                <button
                  type="submit"
                  className="etape3-button primary"
                >
                  Voir le résumé →
                </button>
              </div>
            </form>
          </section>
        </main>
      </div>
    </>
  )
}

export default Etape3CalculsQuincaillerie