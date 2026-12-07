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
  const page = Math.max(1, Number.parseInt(searchParams.get("page"), 10) || 1);
  const [praticiens, setPraticiens] = useState([]);
  const [pageSuivante, setPageSuivante] = useState(false);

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
            // Un document de plus pour savoir s'il existe une page suivante
            limit: PAR_PAGE + 1,
            skip: (page - 1) * PAR_PAGE,
          }),
        })
          .then((res) => res.json())
          .then((data) => {
            const docs = data.docs ?? [];
            setPageSuivante(docs.length > PAR_PAGE);
            setPraticiens(docs.slice(0, PAR_PAGE));
          })
          .catch((err) => {
            if (err.name !== "AbortError") {
              console.error("Erreur CouchDB :", err);
            }
          });
      },
      search ? 300 : 0,
    );

    return () => {
      clearTimeout(delai);
      controller.abort();
    };
  }, [search, page]);

  function allerALaPage(nouvellePage) {
    const params = new URLSearchParams(searchParams);
    if (nouvellePage > 1) {
      params.set("page", nouvellePage);
    } else {
      params.delete("page");
    }
    setSearchParams(params);
    window.scrollTo({ top: 0 });
  }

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

        {(page > 1 || pageSuivante) && (
          <div className="pagination">
            <button
              type="button"
              onClick={() => allerALaPage(page - 1)}
              disabled={page === 1}
            >
              Précédent
            </button>
            <span>Page {page}</span>
            <button
              type="button"
              onClick={() => allerALaPage(page + 1)}
              disabled={!pageSuivante}
            >
              Suivant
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
