<template>
  <main class="about-page">
    <header class="about-header">
      <span class="about-eyebrow">E-PNMLS</span>
      <h1>À propos du portail</h1>
      <p>Un outil numérique au service de la gestion des ressources humaines du PNMLS.</p>
    </header>

    <div class="about-content">
      <section class="about-story" aria-labelledby="about-story-title">
        <div class="about-section-heading">
          <span class="about-icon"><i class="fas fa-lightbulb" aria-hidden="true"></i></span>
          <div>
            <span class="about-eyebrow">Notre démarche</span>
            <h2 id="about-story-title">Une gestion RH plus simple et mieux coordonnée</h2>
          </div>
        </div>

        <p>
          Au début de l’année 2026, le <strong>Secrétaire Exécutif National</strong> a réuni
          l’équipe de la Section Technologie de l’Information afin de réfléchir aux solutions
          numériques susceptibles d’améliorer le fonctionnement interne de l’institution,
          de moderniser les méthodes de travail et de répondre aux difficultés rencontrées
          dans la gestion quotidienne des ressources humaines.
        </p>
        <p>
          Inspirée par le Professeur Docteur Lievin KAPEND A KALALA, cette réflexion partait
          notamment des défis liés au suivi administratif et à la
          coordination des agents : accès rapide à des informations actualisées sur les équipes,
          suivi des présences et des absences, gestion des congés, attribution et suivi des tâches,
          organisation des agendas, circulation des documents, respect des circuits de validation,
          informations consolidées pour la prise de décision et accès aux mails professionnels.
        </p>
        <p>
          Une gestion efficace des ressources humaines repose sur des informations fiables
          concernant les agents, leurs affectations, leurs présences, leurs congés, leurs tâches,
          leurs performances et les actes administratifs liés à leur parcours professionnel.
        </p>
        <p>
          L’application intégrée E-PNMLS vise à centraliser, sécuriser et automatiser les principaux
          processus administratifs, à améliorer la circulation de l’information et à fournir aux
          responsables des tableaux de bord facilitant le suivi et la prise de décision.
        </p>
      </section>

      <aside class="about-contact" aria-labelledby="about-contact-title">
        <span class="about-eyebrow">Nous joindre</span>
        <h2 id="about-contact-title">Contact</h2>

        <a class="contact-item" href="tel:+243896730298">
          <span class="contact-icon"><i class="fas fa-phone" aria-hidden="true"></i></span>
          <span><small>Téléphone</small><strong>+243 89 67 30 298</strong></span>
        </a>
        <div class="contact-item">
          <span class="contact-icon"><i class="fas fa-location-dot" aria-hidden="true"></i></span>
          <span><small>Adresse</small><strong>Boulevard Triomphal — Ex 24 novembre, Kasa-Vubu</strong></span>
        </div>
        <a class="contact-item" href="mailto:secretariat@pnmls.cd">
          <span class="contact-icon"><i class="fas fa-envelope" aria-hidden="true"></i></span>
          <span><small>E-mail</small><strong>secretariat@pnmls.cd</strong></span>
        </a>
        <div class="contact-item">
          <span class="contact-icon"><i class="fas fa-clock" aria-hidden="true"></i></span>
          <span><small>Heures d’ouverture</small><strong>Du lundi au vendredi, de 08h00 à 16h00</strong></span>
        </div>
      </aside>
    </div>
  </main>
</template>

<style scoped>
.about-page {
  --about-ink: #173044;
  --about-muted: #607586;
  --about-line: #dce7ec;
  --about-accent: #0b8178;
  max-width: 1180px;
  margin: 0 auto;
  padding: 32px 18px 56px;
  color: var(--about-ink);
}

.about-header {
  padding: 38px 42px;
  border-radius: 12px;
  color: #fff;
  background: linear-gradient(120deg, #073b59, #087b78);
}

.about-eyebrow {
  display: block;
  margin-bottom: 7px;
  color: var(--about-accent);
  font-size: .75rem;
  font-weight: 800;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.about-header .about-eyebrow { color: #a4e7dc; }
.about-header h1 { margin: 0 0 9px; font-size: clamp(1.8rem, 4vw, 2.7rem); }
.about-header p { max-width: 680px; margin: 0; color: #d9edf2; }

.about-content {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  align-items: start;
  gap: 22px;
  margin-top: 22px;
}

.about-story, .about-contact {
  padding: 28px;
  border: 1px solid var(--about-line);
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 10px 28px rgba(15, 49, 68, .05);
}

.about-section-heading { display: flex; align-items: center; gap: 15px; margin-bottom: 22px; }
.about-icon, .contact-icon { display: grid; flex: 0 0 auto; place-items: center; color: var(--about-accent); background: #e2f5f1; }
.about-icon { width: 48px; height: 48px; border-radius: 10px; font-size: 1.15rem; }
.about-section-heading .about-eyebrow { margin-bottom: 3px; }
.about-section-heading h2, .about-contact h2 { margin: 0; font-size: 1.25rem; }
.about-story p { margin: 0 0 15px; color: #435b6b; line-height: 1.75; }
.about-story p:last-child { margin-bottom: 0; }
.about-contact h2 { margin-bottom: 22px; }
.contact-item { display: flex; align-items: flex-start; gap: 12px; margin-top: 17px; color: inherit; text-decoration: none; }
.contact-item:first-of-type { margin-top: 0; }
.contact-item:hover strong { color: var(--about-accent); }
.contact-icon { width: 38px; height: 38px; border-radius: 9px; }
.contact-item small, .contact-item strong { display: block; }
.contact-item small { margin: 1px 0 4px; color: var(--about-muted); }
.contact-item strong { font-size: .92rem; line-height: 1.45; overflow-wrap: anywhere; }

@media (max-width: 800px) {
  .about-content { grid-template-columns: 1fr; }
  .about-contact { order: -1; }
}

@media (max-width: 560px) {
  .about-page { padding: 18px 10px 40px; }
  .about-header { padding: 28px 22px; }
  .about-story, .about-contact { padding: 21px 17px; }
  .about-section-heading { align-items: flex-start; }
}
</style>
