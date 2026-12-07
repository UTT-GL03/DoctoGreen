import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

const COUCHDB_URL = "http://localhost:5984/doctogreen";
const PAR_PAGE = 24;
const CHAMPS_RECHERCHE = ["name", "type", "departement", "description"];

// Échappe les caractères spéciaux de la saisie pour l'utiliser dans un $regex
function echapperRegex(texte) {
  return texte.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function construireSelecteur(recherche) {
  // Exclut les documents de conception (_design/...)
  const selecteur = { _id: { $regex: "^[^_]" } };
  const mots = recherche.trim().split(/\s+/).filter(Boolean);

  if (mots.length > 0) {
    // Chaque mot doit apparaître dans au moins un champ (insensible à la casse)
    selecteur.$and = mots.map((mot) => ({
      $or: CHAMPS_RECHERCHE.map((champ) => ({
        [champ]: { $regex: `(?i)${echapperRegex(mot)}` },
      })),
    }));
  }

  return selecteur;
}

function Praticiens() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const [praticiens, setPraticiens] = useState([]);
  const [nextBookmark, setNextBookmark] = useState();
  const [requestedBookmark, setRequestedBookmark] = useState();
  const [rechercheCourante, setRechercheCourante] = useState(search);

  // Nouvelle recherche : on repart de la première page
  if (search !== rechercheCourante) {
    setRechercheCourante(search);
    setRequestedBookmark(undefined);
    setNextBookmark(null);
  }

  useEffect(() => {
    const controller = new AbortController();

    // Pendant la saisie, on attend que l'utilisateur ait fini de taper
    const delai = setTimeout(
      () => {
        fetch(`${COUCHDB_URL}/_find`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            selector: construireSelecteur(search),
            // Uniquement les champs affichés : pas les créneaux
            fields: ["_id", "name", "type", "departement", "description"],
            bookmark: requestedBookmark,
            limit: PAR_PAGE,
          }),
        })
          .then((res) => res.json())
          .then((data) => {
            const docs = data.docs ?? [];
            // Première page : on remplace la liste, sinon on ajoute à la suite
            setPraticiens((precedents) =>
              requestedBookmark ? [...precedents, ...docs] : docs,
            );
            // Moins de PAR_PAGE résultats : il n'y a plus rien à charger
            setNextBookmark(docs.length === PAR_PAGE ? data.bookmark : null);
          })
          .catch((err) => {
            if (err.name !== "AbortError") {
              console.error("Erreur CouchDB :", err);
            }
          });
      },
      search && !requestedBookmark ? 300 : 0,
    );

    return () => {
      clearTimeout(delai);
      controller.abort();
    };
  }, [search, requestedBookmark]);

  return (
    <main>
      <section className="search-section" aria-labelledby="search-title">
        <input
          id="doctor-search"
          type="search"
          value={search}
          onChange={(event) => {
            const value = event.target.value;
            setSearchParams(value ? { search: value } : {});
          }}
          placeholder="Rechercher un praticien"
        />
      </section>

      <section className="doctors-section" aria-labelledby="doctors-title">
        <h2 id="doctors-title">Liste praticien proche</h2>

        <div className="doctor-list">
          {praticiens.map((praticien) => (
            <Praticien id={praticien._id} {...praticien} key={praticien._id} />
          ))}

          {praticiens.length === 0 && (
            <p className="empty-state">Aucun praticien trouvé.</p>
          )}
        </div>

        {nextBookmark && (
          <div className="pagination">
            <button
              type="button"
              onClick={() => setRequestedBookmark(nextBookmark)}
            >
              Afficher plus
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

function Praticien({ id, name, type, departement, description }) {
  return (
    <article className="doctor-card">
      <header>
        <span className="doctor-label">{type}</span>
        <h3>
          <Link to={`/${id}`}>{name}</Link>
        </h3>
      </header>

      {departement && (
        <p>
          <strong>Département :</strong> {departement}
        </p>
      )}

      <p className="doctor-address">{description}</p>
    </article>
  );
}

export default Praticiens;
