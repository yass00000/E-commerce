import React from 'react'
import "./landing.css"
const Landing = () => {
  return (
    <div>
       <header>
    <div className="brand">
      {/* Place logo file at assets/logo.png */}
      <img
        src="https://scontent.ftun14-1.fna.fbcdn.net/v/t39.30808-6/454945017_1962789194184085_8038871911003898028_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=Uhmfqovanh8Q7kNvwGIHxBp&_nc_oc=Adm_CYLrdQo8qKfVXwrQfJQlGPxJ2oj6Aev3EhxDYJdb8nMmJ_4G5JUMjcoLUPMD5v_LGsKxYzHLLF1e8p0MkLDH&_nc_zt=23&_nc_ht=scontent.ftun14-1.fna&_nc_gid=CB3gdEUZVu_kua0LDchuUQ&oh=00_AfXTpA25N8k7dCmeQzxBFgwi816TC1IuBNVkiiOUlqXo-g&oe=68A18D35"
        alt="GUEZ HOME logo"
      />
      <div style={{ color: "#fff", fontWeight: 700, letterSpacing: 1 }}>
        GUEZ HOME
      </div>
    </div>
    <nav>
      <a href="#">Accueil</a>
      <a href="#products">Produits</a>
      <a href="#about">À propos</a>
      <a href="#contact" className="cta">
        Contact
      </a>
    </nav>
  </header>
  <section style={{ padding: 8 }}>
    <div className="hero" aria-hidden="false">
      <div style={{ textAlign: "center", color: "#b08f5b", fontSize: 20 }}>
        Services &amp; Linge de Maison
      </div>
      <h1>
        Reimagine
        <br />
        Votre Espace
      </h1>
      <p>
        Rideaux, coussins, linge de lit &amp; accessoires — confection sur
        mesure.
      </p>
      <div style={{ textAlign: "center", marginTop: 18 }}>
        <a className="btn-primary" href="#products">
          Voir les produits
        </a>
      </div>
    </div>
  </section>
  <main>
    <h2 className="section-title">Nos Collections</h2>
    <section id="products" className="grid" aria-label="Produits">
      {/* Put product images into assets/product1.jpg ... product6.jpg */}
      <article
        className="card"
        data-id={1}
        data-name="Rideau Lin Naturel"
        data-price={69}
      >
        <img src="https://www.tropheesdelamaison.com/wp-content/uploads/rideaux-pour-salon-1.jpg" alt="Rideau Lin Naturel" />
        <h3>Rideau Lin Naturel</h3>
        <p>Élégant, léger et tamisant — confection sur mesure.</p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <div className="price">€69</div>
          <div className="actions">
            <button className="btn btn--outline" onclick="openQuickView(1)">
              Voir
            </button>
            <button className="btn btn--add" onclick="addToCart(1)">
              Ajouter
            </button>
          </div>
        </div>
      </article>
      <article
        className="card"
        data-id={2}
        data-name="Coussin Velours"
        data-price={29}
      >
        <img src="https://images-na.ssl-images-amazon.com/images/I/81S-hGkjnAL._AC_SL1500_.jpg" alt="Coussin Velours" />
        <h3>Coussin Velours</h3>
        <p>Confort et finition luxueuse.</p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <div className="price">€29</div>
          <div className="actions">
            <button className="btn btn--outline" onclick="openQuickView(2)">
              Voir
            </button>
            <button className="btn btn--add" onclick="addToCart(2)">
              Ajouter
            </button>
          </div>
        </div>
      </article>
      <article
        className="card"
        data-id={3}
        data-name="Nappe Coton"
        data-price={39}
      >
        <img src="https://www.rideaux-thermiques.com/wp-content/uploads/2024/05/rideau-thermique-violet-3-1024x1024.jpg" alt="Nappe Coton" />
        <h3>Nappe Coton</h3>
        <p>Idéale pour les repas en famille.</p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <div className="price">€39</div>
          <div className="actions">
            <button className="btn btn--outline" onclick="openQuickView(3)">
              Voir
            </button>
            <button className="btn btn--add" onclick="addToCart(3)">
              Ajouter
            </button>
          </div>
        </div>
      </article>
      <article
        className="card"
        data-id={4}
        data-name="Jeté de Canapé"
        data-price={79}
      >
        <img src="https://m.media-amazon.com/images/I/710JIZe0yOL._AC_SL1500_.jpg" alt="Jeté de Canapé" />
        <h3>Jeté de Canapé</h3>
        <p>Chaleureux et résistant.</p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <div className="price">€79</div>
          <div className="actions">
            <button className="btn btn--outline" onclick="openQuickView(4)">
              Voir
            </button>
            <button className="btn btn--add" onclick="addToCart(4)">
              Ajouter
            </button>
          </div>
        </div>
      </article>
      <article
        className="card"
        data-id={5}
        data-name="Voilage Blanc"
        data-price={49}
      >
        <img src="https://tse4.mm.bing.net/th/id/OIP.5ZgBWpYpCbVcJqY9BzrTcwHaJo?pid=Api&P=0&h=180" alt="Voilage Blanc" />
        <h3>Voilage Blanc</h3>
        <p>Finesse et luminosité.</p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <div className="price">€49</div>
          <div className="actions">
            <button className="btn btn--outline" onclick="openQuickView(5)">
              Voir
            </button>
            <button className="btn btn--add" onclick="addToCart(5)">
              Ajouter
            </button>
          </div>
        </div>
      </article>
      <article
        className="card"
        data-id={6}
        data-name="Housse de Coussin"
        data-price={19}
      >
        <img src="https://asset1.cxnmarksandspencer.com/is/image/mands/HF_05_T47_6127C_V0_X_EC_2?wid=1024&qlt=80" alt="Housse de Coussin" />
        <h3>Housse de Coussin</h3>
        <p>Motifs raffinés, tailles variées.</p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <div className="price">€19</div>
          <div className="actions">
            <button className="btn btn--outline" onclick="openQuickView(6)">
              Voir
            </button>
            <button className="btn btn--add" onclick="addToCart(6)">
              Ajouter
            </button>
          </div>
        </div>
      </article>
    </section>
    <section id="about" style={{ marginTop: 34 }}>
      <h2 className="section-title">À propos de GUEZ HOME</h2>
      <p style={{ maxWidth: 900, color: "#6e635b" }}>
        GUEZ HOME crée du linge de maison sur mesure avec une attention portée à
        la matière et aux finitions. Nous confectionnons rideaux, coussins,
        nappes et plus encore, pour que votre intérieur soit beau et
        confortable.
      </p>
    </section>
    <section id="contact" style={{ marginTop: 28, paddingBottom: 40 }}>
      <h2 className="section-title">Contact &amp; Devis</h2>
      <p>
        Pour commander, demander un devis sur-mesure ou toute question,
        remplissez le formulaire ou écrivez-nous directement à{" "}
        <a href="mailto:contact@guezhome.com">contact@guezhome.com</a>.
      </p>
      <form
        id="contactForm"
        style={{
          maxWidth: 720,
          background: "var(--cream)",
          padding: 18,
          borderRadius: 12,
          marginTop: 12
        }}
      >
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <input
            name="name"
            placeholder="Votre nom"
            required=""
            style={{
              flex: 1,
              padding: 10,
              borderRadius: 8,
              border: "1px solid #ddd"
            }}
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            required=""
            style={{
              flex: 1,
              padding: 10,
              borderRadius: 8,
              border: "1px solid #ddd"
            }}
          />
        </div>
        <textarea
          name="message"
          placeholder="Message / Détails de la demande"
          required=""
          style={{
            width: "100%",
            marginTop: 12,
            padding: 10,
            borderRadius: 8,
            border: "1px solid #ddd",
            minHeight: 120
          }}
          defaultValue={""}
        />
        <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
          <button type="submit" className="btn btn--add">
            Envoyer
          </button>
          <button type="reset" className="btn btn--outline">
            Réinitialiser
          </button>
        </div>
      </form>
    </section>
  </main>
  <footer>
    © <span id="year" /> GUEZ HOME — Confection &amp; Service client •{" "}
    <a href="mailto:contact@guezhome.com">contact@guezhome.com</a>
  </footer>
  <button className="cart-btn" onclick="toggleCart()">
    🛒 <span id="cartCount">0</span>
  </button>
  <div className="cart-panel" id="cartPanel">
    <strong>Panier</strong>
    <div id="cartItems" />
    <div
      style={{
        marginTop: 12,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      <div>
        Total: <strong id="cartTotal">€0</strong>
      </div>
      <button className="btn btn--add" onclick="checkout()">
        Commander
      </button>
    </div>
  </div>
  <header>
    <div className="logo">GUEZ HOME</div>
    <div className="phone">📞 52488453</div>
  </header>
  <main>
    <h1>Bienvenue sur GUEZ HOME</h1>
    <p>Votre spécialiste en linge de maison élégant.</p>
  </main>

    </div>
  )
}

export default Landing
