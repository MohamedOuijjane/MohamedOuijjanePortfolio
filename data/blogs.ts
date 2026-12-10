import type { LocalizedField } from "./projects";

/**
 * Article content is a list of typed blocks rather than MDX, so it needs no
 * extra build step and stays type-checked. In `p` and `li` text, `backticks`
 * render as inline code and **double asterisks** as bold.
 */
export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "code"; lang?: string; code: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; text: string };

export type BlogPost = {
  slugs: LocalizedField;
  title: LocalizedField;
  excerpt: LocalizedField;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  readingMinutes: number;
  tags: string[];
  cover: string;
  /** Hide the cover on the article page when the same visual appears in the body. */
  hideCoverInArticle?: boolean;
  repo?: string;
  content: { en: BlogBlock[]; fr: BlogBlock[] };
};

export const blogPosts: BlogPost[] = [
  {
    slugs: {
      en: "scale-to-zero-azure-container-apps-spring-boot-graalvm",
      fr: "scale-to-zero-azure-container-apps-spring-boot-graalvm",
    },
    title: {
      en: "Scale-to-zero on Azure Container Apps with Spring Boot and GraalVM native",
      fr: "Scale-to-zero sur Azure Container Apps avec Spring Boot et GraalVM native",
    },
    excerpt: {
      en: "Running a ticket classification API at zero replicas when idle and up to four under load, then measuring what the cold start really costs and where the time goes.",
      fr: "Faire tourner une API de classification de tickets à zéro réplica au repos et jusqu'à quatre sous la charge, puis mesurer ce que coûte vraiment le démarrage à froid et où passe le temps.",
    },
    date: "2026-12-10",
    readingMinutes: 9,
    tags: ["Azure", "Spring Boot", "GraalVM", "KEDA", "k6", "Terraform"],
    cover: "/images/projects/elastic-triage/elastic-triage-cover.webp",
    hideCoverInArticle: true,
    repo: "https://github.com/MohamedOuijjane/elastic-triage",
    content: {
      fr: [
        {
          type: "p",
          text: "Le trafic d'un support client arrive par vagues : une panne, une facturation ratée ou une campagne marketing multiplient les tickets en quelques minutes, puis tout retombe. Une capacité fixe est soit surdimensionnée, donc payée à ne rien faire la nuit, soit sous-dimensionnée, donc saturée au moment où elle compte. Dans **elastic-triage**, j'ai voulu mesurer de bout en bout l'autre option : un service qui descend à zéro réplica au repos et monte sous la charge.",
        },
        { type: "h2", text: "Le service" },
        {
          type: "p",
          text: "Elastic Triage est une API Spring Boot 3.5 / Java 21 qui classe des tickets de support en `BILLING`, `TECHNICAL`, `SECURITY` ou `OTHER`. Le moteur est volontairement simple et déterministe :",
        },
        {
          type: "ol",
          items: [
            "**Normalisation** du sujet et du corps : minuscules, suppression des accents (NFD), espaces regroupés. `Débité` et `DEBITE` deviennent `debite`.",
            "**Règles pondérées** : chaque catégorie a des mots-clés avec un poids ; une règle ne correspond qu'à un mot entier (`bug` ne correspond pas à `debugger`).",
            "**Score** : somme des poids par catégorie ; le plus élevé gagne, avec la priorité `SECURITY` > `BILLING` > `TECHNICAL` en cas d'égalité.",
            "**Confiance** : score du gagnant divisé par le total des scores trouvés.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `curl -s localhost:8080/api/v1/tickets/classify -H 'Content-Type: application/json' \\
  -d '{"id":"T-001","subject":"Facture en double","body":"J'\\''ai été débité deux fois ce mois-ci"}'

{"id":"T-001","category":"BILLING","confidence":1.0,"matchedRules":["facture","debite"],"rulesetVersion":"2026.12.1"}`,
        },
        {
          type: "p",
          text: "Le code suit une architecture hexagonale : le domaine et la couche application ne dépendent que du JDK, et des tests ArchUnit le vérifient à chaque build. Les erreurs sortent au format RFC 9457 Problem Details, sans trace de pile.",
        },
        { type: "h2", text: "Le modèle d'élasticité" },
        {
          type: "p",
          text: "Azure Container Apps, en plan Consumption, facture à la seconde le temps où des réplicas tournent. La mise à l'échelle est pilotée par KEDA. Voici la configuration, entièrement décrite en Terraform :",
        },
        {
          type: "table",
          head: ["Réglage", "Valeur", "Effet"],
          rows: [
            ["Réplicas min / max", "0 / 4", "zéro coût au repos ; plafond de coût et de charge"],
            ["Règle de mise à l'échelle", "HTTP, `concurrentRequests = 20`", "au-delà de 20 requêtes simultanées par réplica, KEDA en ajoute un"],
            ["CPU / mémoire", "1 vCPU / 2 Gio", "en Consumption, la mémoire vaut deux fois le CPU"],
            ["Sonde de démarrage", "`/readyz`", "aucune requête avant que les règles soient compilées"],
            ["Révisions", "mode unique", "l'ancienne révision sert jusqu'à ce que la nouvelle soit prête"],
          ],
        },
        {
          type: "p",
          text: "La contrepartie est le **démarrage à froid** : après une période d'inactivité, la première requête attend qu'un réplica soit planifié, que l'image soit tirée depuis Azure Container Registry, puis que le processus démarre.",
        },
        { type: "h2", text: "Pourquoi une image native GraalVM" },
        {
          type: "p",
          text: "Un processus Spring Boot sur la JVM passe plusieurs secondes à charger ses classes et à construire son contexte, et ce temps se voit directement côté utilisateur. J'ai donc compilé le service en image native avec Spring AOT et GraalVM. Le processus natif démarre en moins d'une demi-seconde (0,37 s en local).",
        },
        {
          type: "p",
          text: "Ce choix a un coût, que j'ai documenté dans un ADR :",
        },
        {
          type: "ul",
          items: [
            "la compilation native prend plusieurs minutes (environ 8 sur mon poste) et plusieurs Go de mémoire ; elle tourne dans un Dockerfile dédié et en CI ;",
            "les bibliothèques fondées sur la réflexion demandent des hints, et un comportement qui doit varier à l'exécution ne peut pas reposer sur des beans `@Conditional` ;",
            "le débit maximal peut être inférieur à celui d'un JIT chauffé : c'est au benchmark de dire si cela compte ici.",
          ],
        },
        {
          type: "p",
          text: "La suite de tests tourne aussi dans l'image native, à l'exception des tests ArchUnit et de ceux qui démarrent un contexte hors du cadre de test Spring.",
        },
        { type: "h2", text: "Le protocole de mesure" },
        {
          type: "ul",
          items: [
            "`make bench-load` : profil k6 qui monte à 200 req/s, tient un pic de 3 minutes puis redescend ; export Azure Monitor (`Replicas`, `Requests`, `ResponseTime`) sur la fenêtre du test, puis mesure du délai de retour à zéro.",
            "`make bench-compare` : le même profil sur une application fixée à 1 réplica et sur l'application élastique (0 à 4).",
            "`make bench-coldstart` : temps jusqu'à la première réponse depuis zéro réplica, 5 fois.",
            "Seuils k6 : p95 < 300 ms et moins de 1 % d'erreurs.",
          ],
        },
        {
          type: "p",
          text: "Mesures prises le 5 décembre 2026 sur Azure Container Apps (`francecentral`, Consumption, 1 vCPU / 2 Gio par réplica), avec k6 lancé depuis un poste au Maroc.",
        },
        { type: "h2", text: "Résultats sous charge" },
        {
          type: "table",
          head: ["Application", "Requêtes", "p95 k6", "Erreurs", "Débit", "Réplicas max", "Temps serveur moyen", "Retour à zéro"],
          rows: [
            ["fixe (1 réplica)", "47 954", "58,1 ms", "0,00 %", "159,8 req/s", "1", "1 à 2 ms", "sans objet"],
            ["élastique native (0–4)", "48 048", "74,2 ms", "0,00 %", "160,2 req/s", "4", "1,75 à 6 ms", "454 s"],
          ],
        },
        {
          type: "image",
          src: "/images/projects/elastic-triage/elastic-triage-1.webp",
          alt: "Nombre de réplicas pendant le test de charge, application fixe et application élastique",
          caption: "Réplicas (Azure Monitor) : l'application élastique passe à 4 réplicas dès la première minute.",
        },
        {
          type: "image",
          src: "/images/projects/elastic-triage/elastic-triage-2.webp",
          alt: "Débit en requêtes par seconde pendant le test de charge",
          caption: "Débit (req/s) pendant le test : même profil sur les deux applications.",
        },
        {
          type: "image",
          src: "/images/projects/elastic-triage/elastic-triage-3.webp",
          alt: "Temps de réponse moyen côté serveur",
          caption: "Temps de réponse moyen côté serveur (Azure Monitor).",
        },
        {
          type: "p",
          text: "Ce qu'il faut lire dans ces chiffres :",
        },
        {
          type: "ul",
          items: [
            "Le classement coûte environ 2 ms côté serveur. La règle HTTP ajoute des réplicas d'après le volume de requêtes simultanées, bien avant que le CPU ne sature : c'est pour cela que l'application élastique monte à 4 alors qu'un réplica unique tient le même profil.",
            "L'essentiel du p95 mesuré par k6 est le trajet réseau entre le client et la région France Central, pas le traitement.",
            "Le retour à zéro prend 454 s : la période de refroidissement de 300 s par défaut, plus l'arrêt progressif des réplicas.",
            "Azure Monitor ne fournit qu'un temps de réponse moyen par minute, pas de percentiles : le p95 vient de k6, côté client.",
          ],
        },
        { type: "h2", text: "Le démarrage à froid, décomposé" },
        {
          type: "table",
          head: ["Démarrage à froid (native, depuis zéro)", "Essais", "Médiane", "Min", "Max"],
          rows: [["Container Apps", "5", "27 012 ms", "16 666 ms", "34 032 ms"]],
        },
        {
          type: "image",
          src: "/images/projects/elastic-triage/elastic-triage-4.webp",
          alt: "Temps jusqu'à la première réponse depuis zéro réplica, 5 essais",
          caption: "Temps jusqu'à la première réponse depuis zéro réplica : distribution des 5 essais.",
        },
        {
          type: "p",
          text: "27 secondes, alors que le processus démarre en 0,37 s : le reste appartient à la plateforme. Les logs système (`ContainerAppSystemLogs_CL`) de l'essai à 27,0 s donnent la répartition :",
        },
        {
          type: "ul",
          items: [
            "environ 13 s avant que KEDA n'active le déploiement ;",
            "2 s de planification du réplica ;",
            "3,6 s de téléchargement de l'image (64 Mo) ;",
            "environ 7 s de création et de démarrage du conteneur.",
          ],
        },
        {
          type: "p",
          text: "L'attente de l'activation varie d'un essai à l'autre (6 s pour l'essai à 16,7 s) et explique l'essentiel de l'écart entre les essais.",
        },
        { type: "h2", text: "Livraison continue sans secret" },
        {
          type: "p",
          text: "À chaque tag `v*`, GitHub Actions s'authentifie auprès d'Azure par OIDC, via un identifiant fédéré qui n'accepte que l'environnement `azure` de ce dépôt : aucune clé n'est stockée. Le workflow pousse l'image native dans ACR, crée une nouvelle révision épinglée par digest, lance un test de fumée sur l'URL publique et redéploie l'image précédente si ce test échoue.",
        },
        { type: "h2", text: "Ce que j'en retiens" },
        {
          type: "ul",
          items: [
            "**Mesurer avant d'optimiser.** L'image native a réglé la part du processus, mais c'est la plateforme qui domine le démarrage à froid.",
            "**Le scale-to-zero a un prix visible.** Si la première réponse après une longue inactivité doit être rapide, `min_replicas = 1` supprime le démarrage à froid, au prix d'un réplica toujours facturé.",
            "**Une règle de concurrence HTTP réagit au volume, pas au CPU.** Pour un traitement de 2 ms, c'est elle qui décide du nombre de réplicas.",
          ],
        },
        {
          type: "note",
          text: "Le code, l'infrastructure Terraform, les scripts de benchmark et les données brutes de ces mesures sont dans le dépôt elastic-triage.",
        },
      ],
      en: [
        {
          type: "p",
          text: "Customer support traffic comes in waves: an outage, a failed billing run or a marketing campaign multiplies tickets within minutes, then everything drops. Fixed capacity is either oversized, and paid for doing nothing at night, or undersized, and saturated exactly when it matters. With **elastic-triage** I wanted to measure the other option end to end: a service that goes down to zero replicas at rest and scales up under load.",
        },
        { type: "h2", text: "The service" },
        {
          type: "p",
          text: "Elastic Triage is a Spring Boot 3.5 / Java 21 API that classifies support tickets as `BILLING`, `TECHNICAL`, `SECURITY` or `OTHER`. The engine is deliberately simple and deterministic:",
        },
        {
          type: "ol",
          items: [
            "**Normalization** of subject and body: lowercase, accents removed (NFD), spaces collapsed. `Débité` and `DEBITE` both become `debite`.",
            "**Weighted rules**: each category has keywords with a weight; a rule only matches a whole word (`bug` does not match `debugger`).",
            "**Score**: sum of weights per category; the highest wins, with `SECURITY` > `BILLING` > `TECHNICAL` on ties.",
            "**Confidence**: the winner's score divided by the total of matched scores.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `curl -s localhost:8080/api/v1/tickets/classify -H 'Content-Type: application/json' \\
  -d '{"id":"T-001","subject":"Facture en double","body":"J'\\''ai été débité deux fois ce mois-ci"}'

{"id":"T-001","category":"BILLING","confidence":1.0,"matchedRules":["facture","debite"],"rulesetVersion":"2026.12.1"}`,
        },
        {
          type: "p",
          text: "The code follows a hexagonal architecture: the domain and application layers depend only on the JDK, and ArchUnit tests check it on every build. Errors are returned as RFC 9457 Problem Details, without stack traces.",
        },
        { type: "h2", text: "The elasticity model" },
        {
          type: "p",
          text: "Azure Container Apps on the Consumption plan bills per second of running replicas. Scaling is driven by KEDA. Here is the configuration, fully described in Terraform:",
        },
        {
          type: "table",
          head: ["Setting", "Value", "Effect"],
          rows: [
            ["Min / max replicas", "0 / 4", "no cost at rest; caps cost and load"],
            ["Scale rule", "HTTP, `concurrentRequests = 20`", "above 20 concurrent requests per replica, KEDA adds one"],
            ["CPU / memory", "1 vCPU / 2 GiB", "on Consumption, memory is twice the CPU"],
            ["Startup probe", "`/readyz`", "no traffic before the rules are compiled"],
            ["Revisions", "single mode", "the old revision serves until the new one is ready"],
          ],
        },
        {
          type: "p",
          text: "The trade-off is the **cold start**: after an idle period, the first request waits for a replica to be scheduled, the image to be pulled from Azure Container Registry, and the process to start.",
        },
        { type: "h2", text: "Why a GraalVM native image" },
        {
          type: "p",
          text: "A Spring Boot process on the JVM spends seconds loading classes and building its context, and that time is visible to users. So I compiled the service to a native image with Spring AOT and GraalVM. The native process starts in under half a second (0.37 s locally).",
        },
        {
          type: "p",
          text: "That choice has a cost, which I recorded in an ADR:",
        },
        {
          type: "ul",
          items: [
            "native compilation takes several minutes (about 8 on my machine) and several GB of memory; it runs in a dedicated Dockerfile and in CI;",
            "reflection-based libraries need hints, and behaviour that must vary at run time cannot rely on `@Conditional` beans;",
            "peak throughput can be lower than a warmed-up JIT; the benchmark decides whether it matters here.",
          ],
        },
        {
          type: "p",
          text: "The test suite also runs inside the native image, except for ArchUnit tests and tests that start a context outside the Spring test framework.",
        },
        { type: "h2", text: "How it was measured" },
        {
          type: "ul",
          items: [
            "`make bench-load`: a k6 profile that ramps to 200 req/s, holds a 3-minute peak and ramps down; Azure Monitor export (`Replicas`, `Requests`, `ResponseTime`) over the test window, then the time to return to zero.",
            "`make bench-compare`: the same profile against an app pinned to 1 replica and against the elastic app (0 to 4).",
            "`make bench-coldstart`: time to first response from zero replicas, 5 times.",
            "k6 thresholds: p95 < 300 ms and under 1% errors.",
          ],
        },
        {
          type: "p",
          text: "Measured on December 5, 2026 on Azure Container Apps (`francecentral`, Consumption, 1 vCPU / 2 GiB per replica), with k6 running from a machine in Morocco.",
        },
        { type: "h2", text: "Results under load" },
        {
          type: "table",
          head: ["App", "Requests", "k6 p95", "Errors", "Throughput", "Max replicas", "Avg server time", "Back to zero"],
          rows: [
            ["fixed (1 replica)", "47,954", "58.1 ms", "0.00%", "159.8 req/s", "1", "1–2 ms", "n/a"],
            ["elastic native (0–4)", "48,048", "74.2 ms", "0.00%", "160.2 req/s", "4", "1.75–6 ms", "454 s"],
          ],
        },
        {
          type: "image",
          src: "/images/projects/elastic-triage/elastic-triage-1.webp",
          alt: "Replica count during the load test, fixed and elastic apps",
          caption: "Replicas (Azure Monitor): the elastic app reaches 4 replicas within the first minute.",
        },
        {
          type: "image",
          src: "/images/projects/elastic-triage/elastic-triage-2.webp",
          alt: "Throughput in requests per second during the load test",
          caption: "Throughput (req/s) during the test: same profile on both apps.",
        },
        {
          type: "image",
          src: "/images/projects/elastic-triage/elastic-triage-3.webp",
          alt: "Average server-side response time",
          caption: "Average server-side response time (Azure Monitor).",
        },
        {
          type: "p",
          text: "How to read these numbers:",
        },
        {
          type: "ul",
          items: [
            "Classification costs about 2 ms server-side. The HTTP rule adds replicas based on concurrent request volume, long before the CPU saturates: that is why the elastic app scales to 4 while a single replica handles the same profile.",
            "Most of the k6 p95 is the network path between the client and the France Central region, not processing.",
            "Returning to zero takes 454 s: the default 300 s cool-down period, plus the gradual shutdown of replicas.",
            "Azure Monitor only exposes an average response time per minute, not percentiles: the p95 comes from k6, on the client side.",
          ],
        },
        { type: "h2", text: "The cold start, broken down" },
        {
          type: "table",
          head: ["Cold start (native, from zero)", "Runs", "Median", "Min", "Max"],
          rows: [["Container Apps", "5", "27,012 ms", "16,666 ms", "34,032 ms"]],
        },
        {
          type: "image",
          src: "/images/projects/elastic-triage/elastic-triage-4.webp",
          alt: "Time to first response from zero replicas, 5 runs",
          caption: "Time to first response from zero replicas: distribution of the 5 runs.",
        },
        {
          type: "p",
          text: "27 seconds, while the process itself starts in 0.37 s: the rest belongs to the platform. The system logs (`ContainerAppSystemLogs_CL`) for the 27.0 s run give the breakdown:",
        },
        {
          type: "ul",
          items: [
            "about 13 s before KEDA activates the deployment;",
            "2 s to schedule the replica;",
            "3.6 s to pull the image (64 MB);",
            "about 7 s to create and start the container.",
          ],
        },
        {
          type: "p",
          text: "The activation wait varies between runs (6 s for the 16.7 s run) and explains most of the spread.",
        },
        { type: "h2", text: "Keyless continuous delivery" },
        {
          type: "p",
          text: "On every `v*` tag, GitHub Actions authenticates to Azure through OIDC, using a federated credential that only accepts this repository's `azure` environment: no key is stored anywhere. The workflow pushes the native image to ACR, creates a new revision pinned by digest, runs a smoke test on the public URL, and redeploys the previous image if that test fails.",
        },
        { type: "h2", text: "Takeaways" },
        {
          type: "ul",
          items: [
            "**Measure before optimizing.** The native image fixed the process part, but the platform dominates the cold start.",
            "**Scale-to-zero has a visible price.** If the first response after a long idle period must be fast, `min_replicas = 1` removes the cold start at the cost of an always-billed replica.",
            "**An HTTP concurrency rule reacts to volume, not CPU.** For 2 ms of work, it is what decides the replica count.",
          ],
        },
        {
          type: "note",
          text: "The code, Terraform infrastructure, benchmark scripts and raw data behind these measurements are in the elastic-triage repository.",
        },
      ],
    },
  },
  {
    slugs: {
      en: "real-time-observability-opentelemetry-kafka-hudi",
      fr: "observabilite-temps-reel-opentelemetry-kafka-hudi",
    },
    title: {
      en: "Building a real-time observability platform with OpenTelemetry, Kafka and Apache Hudi",
      fr: "Construire une plateforme d'observabilité temps réel avec OpenTelemetry, Kafka et Apache Hudi",
    },
    excerpt: {
      en: "How tracelake turns spans from five microservices into per-minute RED metrics, a dependency graph and anomaly alerts, with a Bronze/Silver/Gold lakehouse on MinIO.",
      fr: "Comment tracelake transforme les spans de cinq microservices en métriques RED par minute, en graphe de dépendances et en alertes d'anomalies, avec un lakehouse Bronze/Silver/Gold sur MinIO.",
    },
    date: "2026-12-10",
    readingMinutes: 10,
    tags: ["OpenTelemetry", "Kafka", "Apache Hudi", "Spark", "Trino", "Grafana"],
    cover: "/images/projects/tracelake/tracelake-cover.webp",
    repo: "https://github.com/MohamedOuijjane/tracelake",
    content: {
      fr: [
        {
          type: "p",
          text: "Quand une commande de déjeuner traverse cinq services et devient lente, le plus difficile est de trouver le service responsable. Les logs de chaque machine ne racontent qu'une partie de l'histoire. **tracelake** conserve chaque span, les relie en chemins d'appel, calcule chaque minute le débit, les erreurs et la latence de chaque service, puis signale celui dont le comportement a changé. L'objectif : répondre à « qui a ralenti, depuis quand, et qui l'appelle » depuis un seul tableau de bord.",
        },
        { type: "h2", text: "Le terrain de jeu : une plateforme de livraison de repas" },
        {
          type: "p",
          text: "Pour avoir de vraies traces, il fallait de vrais appels entre services. La démo est une petite plateforme de livraison de repas en cinq services et trois langages :",
        },
        {
          type: "table",
          head: ["Service", "Langage", "Rôle"],
          rows: [
            ["gateway", "Java, Spring Cloud Gateway", "Point d'entrée : `/api/menu/{id}`, `/api/orders`, `/api/payments`"],
            ["restaurants", "Go", "Menus, disponibilité des plats, temps de préparation"],
            ["orders", "Java, Spring Boot, Postgres", "Appelle restaurants, puis payments, puis delivery, et enregistre la commande"],
            ["payments", "Python, FastAPI", "Débite la commande ; environ 5 % des paiements sont refusés"],
            ["delivery", "Python, FastAPI", "Assigne un livreur et renvoie une heure d'arrivée"],
          ],
        },
        {
          type: "p",
          text: "Passer une commande via la gateway produit une seule trace qui traverse les cinq services. Un générateur k6 imite un pic de déjeuner : calme, montée, pic, descente. Toxiproxy permet d'injecter des pannes : 2 s de latence sur payments (F1) ou des erreurs sur restaurants (F2).",
        },
        { type: "h2", text: "Étape 1 : instrumenter sans écrire de code de traçage" },
        {
          type: "p",
          text: "Plutôt que de maintenir un format de traces maison dans trois langages, tout passe par OpenTelemetry :",
        },
        {
          type: "ul",
          items: [
            "Java : l'agent OTel, attaché avec `JAVA_TOOL_OPTIONS` ;",
            "Python : `opentelemetry-instrument` de `opentelemetry-distro` ;",
            "Go : le SDK OTel avec `otelhttp` (Go n'a pas d'agent d'exécution).",
          ],
        },
        {
          type: "p",
          text: "Les services ne sont configurés que par les variables d'environnement standard (`OTEL_SERVICE_NAME`, `OTEL_EXPORTER_OTLP_ENDPOINT`, `OTEL_EXPORTER_OTLP_PROTOCOL`). Chaque saut porte l'en-tête W3C `traceparent` : l'appelant émet un span `CLIENT`, l'appelé un span `SERVER`, et tous partagent le même `trace_id`.",
        },
        { type: "h2", text: "Étape 2 : un collecteur, Kafka comme tampon" },
        {
          type: "p",
          text: "Tous les services envoient de l'OTLP à un seul OpenTelemetry Collector, qui gère le batching et l'export vers Kafka en OTLP JSON, dans trois topics : `otel.traces`, `otel.metrics` et `otel.logs`. Le collecteur partitionne `otel.traces` par identifiant de trace (`partition_traces_by_id`) : tous les spans d'une même commande arrivent dans la même partition. Kafka tourne en mode KRaft, sans ZooKeeper.",
        },
        { type: "h2", text: "Étape 3 : un lakehouse en trois couches" },
        {
          type: "table",
          head: ["Couche", "Emplacement", "Format", "Écrite par"],
          rows: [
            ["Flux brut", "Kafka `otel.*`", "OTLP JSON", "OTel Collector"],
            ["Bronze", "`s3a://bronze/`", "Parquet, partitionné par date et heure", "`bronze_ingest.py`"],
            ["Silver", "`s3a://silver/`", "Hudi Merge on Read", "`silver_spans.py`"],
            ["Gold", "`s3a://gold/`", "Hudi Copy on Write", "`gold_*.py`"],
          ],
        },
        {
          type: "h3",
          text: "Bronze : ne rien interpréter",
        },
        {
          type: "p",
          text: "Un job Spark Structured Streaming lit Kafka et écrit le message tel qu'il est arrivé, plus les métadonnées Kafka, en Parquet sur MinIO, avec ses checkpoints. Rien n'est parsé à ce stade : on peut toujours rejouer Silver depuis Bronze.",
        },
        {
          type: "h3",
          text: "Silver : des spans dédupliqués avec Hudi Merge on Read",
        },
        {
          type: "p",
          text: "Les spans arrivent dans le désordre et parfois en double (retries du collecteur, redélivraison Kafka). La table est très sollicitée en écriture, avec beaucoup de petits lots chaque minute, et ses lecteurs tolèrent des lectures légèrement en retard. D'où le choix d'Apache Hudi en Merge on Read :",
        },
        {
          type: "table",
          head: ["Option Hudi", "Valeur"],
          rows: [
            ["Clé d'enregistrement", "`trace_id`, `span_id`"],
            ["Champ de précombinaison", "`end_ts` (la version la plus récente d'un span gagne)"],
            ["Partition", "`date` (heure de début du span)"],
            ["Opération", "`upsert`"],
            ["Compaction", "asynchrone, depuis Airflow (DAG `hudi_maintenance`)"],
          ],
        },
        {
          type: "p",
          text: "J'ai comparé plusieurs options. Du Parquet simple avec déduplication à la lecture fait payer chaque lecteur. Hudi Copy on Write réécrit des fichiers Parquet à chaque upsert, ce qui coûte cher avec des petits lots fréquents. Delta Lake et Iceberg auraient fonctionné ; Hudi l'a emporté pour son index au niveau de l'enregistrement et sa sémantique d'upsert sur une clé. Résultat : des écritures peu coûteuses et idempotentes en cas de rejeu.",
        },
        {
          type: "h3",
          text: "Gold : des tables petites et prêtes à interroger",
        },
        {
          type: "ul",
          items: [
            "**Métriques RED** par service et par minute (débit, erreurs, latence p50, p95, p99), en ne comptant que les spans `SERVER` ;",
            "**consommation de SLO** ;",
            "**graphe de dépendances**, en appariant les spans `CLIENT` et `SERVER`.",
          ],
        },
        {
          type: "p",
          text: "Ces tables sont petites et surtout lues, donc stockées en Copy on Write.",
        },
        { type: "h2", text: "Étape 4 : détecter les anomalies" },
        {
          type: "p",
          text: "Un job Spark MLlib applique un KMeans sur les métriques RED et réécrit les alertes dans Kafka. Airflow planifie le rapport quotidien, la maintenance Hudi (compaction, nettoyage), le réentraînement hebdomadaire du modèle et des contrôles de qualité des données.",
        },
        { type: "h2", text: "Étape 5 : servir les tables à Grafana" },
        {
          type: "p",
          text: "Trino expose les tables Hudi via un catalogue (avec Hive Metastore), et Grafana les interroge en SQL grâce au plugin `trino-datasource`. Les tableaux de bord lisent directement les couches Gold et Silver.",
        },
        { type: "h2", text: "Faire tenir tout ça sur un ordinateur portable" },
        {
          type: "p",
          text: "Toute la plateforme tient dans un seul `docker-compose.yml` avec trois profils : `core` (Kafka, MinIO, Spark), `full` (plus le collecteur, les services, Postgres, Airflow, Trino, Grafana) et `demo` (plus k6).",
        },
        {
          type: "code",
          lang: "bash",
          code: `cp .env.example .env
make up-full     # profil full, attend que chaque service soit sain
make order       # une commande à travers la gateway
make demo        # trafic k6 (profil déjeuner)
make bronze      # job Bronze en streaming
make loop        # Silver, Gold et détection chaque minute`,
        },
        {
          type: "p",
          text: "La mémoire a été la vraie contrainte. Le profil `full` utilise environ 5 Go une fois démarré. Avec la chaîne Spark en plus (Bronze et `pipeline_loop`), les pics mesurés avec `docker stats` atteignent 11,2 Gio pour 12 Go alloués à Docker. D'où une commande `make demo-lite` qui laisse de côté Kafka UI et Airflow. Autre piège : au premier lancement, Spark télécharge environ 860 Mo de paquets, et deux jobs qui téléchargent en même temps corrompent le cache. `make bronze` ne rend donc la main qu'une fois ce téléchargement terminé.",
        },
        { type: "h2", text: "Limites et suite" },
        {
          type: "ul",
          items: [
            "Les requêtes « read optimized » ne voient que les données compactées : le retard de compaction compte, et il est suivi dans le DAG de qualité des données.",
            "La chaîne Bronze des métriques (`otel.metrics`) est encore marquée à faire dans la documentation d'architecture ; les traces sont la source principale.",
            "La version du bundle Hudi doit suivre celle de Spark et de Scala (`hudi-spark3.5-bundle_2.12` pour Spark 3.5).",
          ],
        },
        { type: "h2", text: "Ce que j'en retiens" },
        {
          type: "ul",
          items: [
            "**OpenTelemetry supprime le code de traçage** dans la logique métier Java et Python, et le collecteur devient le seul endroit où changer le format d'export.",
            "**Partitionner par trace** garde une requête entière dans une seule partition Kafka.",
            "**Garder Bronze brut** permet de rejouer et de corriger la transformation sans perdre de données.",
            "**Merge on Read** est fait pour une table très sollicitée en écriture qui reçoit des doublons et des retardataires.",
          ],
        },
        {
          type: "note",
          text: "Le code, les ADR, les DAG Airflow et les tableaux de bord Grafana sont dans le dépôt tracelake.",
        },
      ],
      en: [
        {
          type: "p",
          text: "When a lunch order crosses five services and gets slow, the hard part is finding which service is responsible. Logs on each box only tell part of the story. **tracelake** keeps every span, joins them into call paths, computes rate, errors and latency per service every minute, and flags the service whose behaviour changed. The goal: answer \"who slowed down, since when, and what calls it\" from one dashboard.",
        },
        { type: "h2", text: "The playground: a food delivery platform" },
        {
          type: "p",
          text: "Real traces need real calls between services. The demo is a small food delivery platform with five services in three languages:",
        },
        {
          type: "table",
          head: ["Service", "Language", "Role"],
          rows: [
            ["gateway", "Java, Spring Cloud Gateway", "Entry point: `/api/menu/{id}`, `/api/orders`, `/api/payments`"],
            ["restaurants", "Go", "Menus, dish availability, preparation time"],
            ["orders", "Java, Spring Boot, Postgres", "Calls restaurants, then payments, then delivery, stores the order"],
            ["payments", "Python, FastAPI", "Charges the order; about 5% of charges are declined"],
            ["delivery", "Python, FastAPI", "Assigns a courier and returns an ETA"],
          ],
        },
        {
          type: "p",
          text: "Placing an order through the gateway produces one trace across all five services. A k6 generator imitates a lunch peak: quiet, ramp up, peak, ramp down. Toxiproxy injects faults: 2 s of latency on payments (F1) or errors on restaurants (F2).",
        },
        { type: "h2", text: "Step 1: instrument without writing tracing code" },
        {
          type: "p",
          text: "Instead of maintaining a custom trace format in three languages, everything goes through OpenTelemetry:",
        },
        {
          type: "ul",
          items: [
            "Java: the OTel agent, attached with `JAVA_TOOL_OPTIONS`;",
            "Python: `opentelemetry-instrument` from `opentelemetry-distro`;",
            "Go: the OTel SDK with `otelhttp` (Go has no runtime agent).",
          ],
        },
        {
          type: "p",
          text: "Services are configured only through standard environment variables (`OTEL_SERVICE_NAME`, `OTEL_EXPORTER_OTLP_ENDPOINT`, `OTEL_EXPORTER_OTLP_PROTOCOL`). Every hop carries the W3C `traceparent` header: the caller emits a `CLIENT` span, the callee a `SERVER` span, and they all share one `trace_id`.",
        },
        { type: "h2", text: "Step 2: one collector, Kafka as the buffer" },
        {
          type: "p",
          text: "All services send OTLP to a single OpenTelemetry Collector, which handles batching and exports to Kafka as OTLP JSON in three topics: `otel.traces`, `otel.metrics` and `otel.logs`. The collector partitions `otel.traces` by trace id (`partition_traces_by_id`), so all spans of one order land in the same partition. Kafka runs in KRaft mode, without ZooKeeper.",
        },
        { type: "h2", text: "Step 3: a three-layer lakehouse" },
        {
          type: "table",
          head: ["Layer", "Location", "Format", "Written by"],
          rows: [
            ["Raw stream", "Kafka `otel.*`", "OTLP JSON", "OTel Collector"],
            ["Bronze", "`s3a://bronze/`", "Parquet, partitioned by date and hour", "`bronze_ingest.py`"],
            ["Silver", "`s3a://silver/`", "Hudi Merge on Read", "`silver_spans.py`"],
            ["Gold", "`s3a://gold/`", "Hudi Copy on Write", "`gold_*.py`"],
          ],
        },
        {
          type: "h3",
          text: "Bronze: interpret nothing",
        },
        {
          type: "p",
          text: "A Spark Structured Streaming job reads Kafka and writes each message exactly as it arrived, plus Kafka metadata, as Parquet on MinIO, with its checkpoints. Nothing is parsed at this stage, so Silver can always be replayed from Bronze.",
        },
        {
          type: "h3",
          text: "Silver: deduplicated spans with Hudi Merge on Read",
        },
        {
          type: "p",
          text: "Spans arrive out of order and sometimes twice (collector retries, Kafka redelivery). The table is write-heavy, with many small batches every minute, and its readers can tolerate slightly stale reads. Hence Apache Hudi in Merge on Read:",
        },
        {
          type: "table",
          head: ["Hudi option", "Value"],
          rows: [
            ["Record key", "`trace_id`, `span_id`"],
            ["Precombine field", "`end_ts` (the latest version of a span wins)"],
            ["Partition", "`date` (span start time)"],
            ["Operation", "`upsert`"],
            ["Compaction", "asynchronous, from Airflow (`hudi_maintenance` DAG)"],
          ],
        },
        {
          type: "p",
          text: "I compared several options. Plain Parquet with dedup at read time makes every reader pay. Hudi Copy on Write rewrites Parquet files on each upsert, which is expensive with frequent small batches. Delta Lake and Iceberg would both have worked; Hudi won for its record-level index and built-in upsert semantics on a key. The result: cheap writes that are idempotent on replay.",
        },
        {
          type: "h3",
          text: "Gold: small, query-ready tables",
        },
        {
          type: "ul",
          items: [
            "**RED metrics** per service per minute (rate, errors, p50, p95, p99 latency), counting only `SERVER` spans;",
            "**SLO burn**;",
            "**dependency graph**, built by pairing `CLIENT` and `SERVER` spans.",
          ],
        },
        {
          type: "p",
          text: "These tables are small and read-heavy, so they use Copy on Write.",
        },
        { type: "h2", text: "Step 4: detect anomalies" },
        {
          type: "p",
          text: "A Spark MLlib job runs KMeans on the RED metrics and writes alerts back to Kafka. Airflow schedules the daily report, Hudi maintenance (compaction, cleaning), weekly model retraining and data quality checks.",
        },
        { type: "h2", text: "Step 5: serve the tables to Grafana" },
        {
          type: "p",
          text: "Trino exposes the Hudi tables through a catalog (backed by Hive Metastore), and Grafana queries them in SQL with the `trino-datasource` plugin. Dashboards read the Gold and Silver layers directly.",
        },
        { type: "h2", text: "Fitting it all on a laptop" },
        {
          type: "p",
          text: "The whole platform lives in one `docker-compose.yml` with three profiles: `core` (Kafka, MinIO, Spark), `full` (plus the collector, services, Postgres, Airflow, Trino, Grafana) and `demo` (plus k6).",
        },
        {
          type: "code",
          lang: "bash",
          code: `cp .env.example .env
make up-full     # full profile, waits until every service is healthy
make order       # one food order through the gateway
make demo        # k6 traffic (lunch profile)
make bronze      # Bronze streaming job
make loop        # Silver, Gold and detection every minute`,
        },
        {
          type: "p",
          text: "Memory was the real constraint. The `full` profile uses about 5 GB once up. With the Spark chain running beside it (Bronze and `pipeline_loop`), peaks measured with `docker stats` reach 11.2 GiB on 12 GB given to Docker. Hence a `make demo-lite` target that leaves out Kafka UI and Airflow. Another trap: on first run, Spark downloads about 860 MB of packages, and two jobs downloading at the same time corrupt the cache, so `make bronze` only returns once that download is done.",
        },
        { type: "h2", text: "Limits and next steps" },
        {
          type: "ul",
          items: [
            "Read-optimized queries only see compacted data, so compaction lag matters; it is tracked in the data quality DAG.",
            "The Bronze path for metrics (`otel.metrics`) is still marked as to-do in the architecture notes; traces are the main source.",
            "The Hudi bundle version must match Spark and Scala (`hudi-spark3.5-bundle_2.12` for Spark 3.5).",
          ],
        },
        { type: "h2", text: "Takeaways" },
        {
          type: "ul",
          items: [
            "**OpenTelemetry removes tracing code** from Java and Python business logic, and the collector becomes the one place to change the export format.",
            "**Partitioning by trace** keeps a whole request in one Kafka partition.",
            "**Keeping Bronze raw** means the transformation can be replayed and fixed without losing data.",
            "**Merge on Read** fits a write-heavy table that receives duplicates and late arrivals.",
          ],
        },
        {
          type: "note",
          text: "The code, ADRs, Airflow DAGs and Grafana dashboards are in the tracelake repository.",
        },
      ],
    },
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slugs.en === slug || p.slugs.fr === slug);
}
