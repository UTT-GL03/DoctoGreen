import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

const COUCHDB_URL = "http://localhost:5984/doctogreen";
const PAR_PAGE = 24;
const CHAMPS_RECHERCHE = ["name", "type", "departement", "description"];
const TYPES_MEDECIN = [
  "Allergologue",
  "Chirurgien",
  "Dentiste",
  "Dermatologue",
  "Infirmier",
  "Kinésithérapeute",
  "Médecin généraliste",
  "Psychologue",
];

function echapperRegex(texte) {
  return texte.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function construireSelecteur(recherche, typeMedecin) {
  const selecteur = { _id: { $regex: "^[^_]" } };

  if (typeMedecin) {
    selecteur.type = typeMedecin;
  }
  const mots = recherche.trim().split(/\s+/).filter(Boolean);

  if (mots.length > 0) {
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
  const typeMedecin = searchParams.get("type") ?? "";
  const [praticiens, setPraticiens] = useState([]);
  const [nextBookmark, setNextBookmark] = useState();
  const [requestedBookmark, setRequestedBookmark] = useState();
  const [rechercheCourante, setRechercheCourante] = useState(search);
  const [typeCourant, setTypeCourant] = useState(typeMedecin);

  if (search !== rechercheCourante || typeMedecin !== typeCourant) {
    setRechercheCourante(search);
    setTypeCourant(typeMedecin);
    setRequestedBookmark(undefined);
    setNextBookmark(null);
  }

  useEffect(() => {
    const controller = new AbortController();

    const delai = setTimeout(
      () => {
        fetch(`${COUCHDB_URL}/_find`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            selector: construireSelecteur(search, typeMedecin),
            fields: ["_id", "name", "type", "departement", "description"],
            sort: [{ departement: "asc" }],
            bookmark: requestedBookmark,
            limit: PAR_PAGE,
          }),
        })
          .then((res) => res.json())
          .then((data) => {
            const docs = data.docs ?? [];
            setPraticiens((precedents) =>
              requestedBookmark ? [...precedents, ...docs] : docs,
            );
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
  }, [search, typeMedecin, requestedBookmark]);

  return (
    <main>
      <section className="search-section" aria-labelledby="search-title">
        <div className="search-container">
          <input
            id="doctor-search"
            type="search"
            value={search}
            onChange={(event) => {
              const value = event.target.value;
              setSearchParams((params) => {
                if (value) params.set("search", value);
                else params.delete("search");
                return params;
              });
            }}
            placeholder="Rechercher un praticien"
          />
          <select
            id="doctor-type"
            aria-label="Type de médecin"
            value={typeMedecin}
            onChange={(event) => {
              const value = event.target.value;
              setSearchParams((params) => {
                if (value) params.set("type", value);
                else params.delete("type");
                return params;
              });
            }}
          >
            <option value="">Tous les types</option>
            {TYPES_MEDECIN.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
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
