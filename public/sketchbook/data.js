// Shared content for all three concepts. Every number here comes from the live site or GitHub.
window.SITE = {
  name: "Shashwat Pratap Singh",
  email: "shashwat.pratap94550@gmail.com", // as on the live site; confirm this inbox
  github: "https://github.com/Shrinet82",
  linkedin: "https://www.linkedin.com/in/shashwat-pratap-singh-a2b984230",
  base: "https://shrinet82.github.io",

  stats: [
    { value: "−82%", label: "S3 provisioning time", note: "45 → 8 min on OPSIE" },
    { value: "< 2 min", label: "runaway-resource cleanup", note: "was 4 to 24 hours" },
    { value: "1st", label: "Agents of SigNoz", note: "Aegis Observe" },
    { value: "4", label: "engineering teams", note: "on platforms I built" },
  ],

  flagships: [
    {
      id: "provision", verb: "Provision", name: "OPSIE",
      line: "Infrastructure used to be a ticket.",
      body: "One Backstage form replaces the ticket queue. Terraform runs through GitHub Actions with OIDC keyless auth, Infracost gates the cost, and the resource lands in the catalog by itself.",
      stack: ["Backstage", "Terraform", "GitHub Actions OIDC", "Infracost"],
      bars: [["S3 bucket", 45, 8], ["VPC + subnets", 60, 12], ["App on Kubernetes", 30, 10]],
      links: [["Case study", "/case-studies/opsie.html"], ["Portal repo", "https://github.com/Shrinet82/Opsie-IDP-BackStage"], ["Infra repo", "https://github.com/Shrinet82/Opsie-backstage-infra"]],
    },
    {
      id: "ship", verb: "Ship", name: "Zero-trust DevSecOps",
      line: "Every image rides through five checks.",
      body: "A zero-trust Azure pipeline for AKS: secrets scan, IaC scan, image scan with SBOM, then DAST against the running app. Trivy found two critical CVEs; both were fixed with dependency upgrades and a hardened rebuild.",
      stack: ["Gitleaks", "Checkov", "Trivy", "OWASP ZAP", "Key Vault CSI"],
      stages: [["Security gates", 266], ["App quality", 189], ["Build factory", 623], ["Delivery", 132], ["Verification", 399]],
      total: "32m 52s",
      links: [["Case study", "/case-studies/devsecops.html"], ["Repo", "https://github.com/Shrinet82/zero-trust-devsecops"]],
    },
    {
      id: "govern", verb: "Govern", name: "Aegis",
      line: "Then a glitch started spawning buckets.",
      body: "Cloud Custodian policies run across AWS and Azure. Resources that break a rule are tagged, then removed, and rules like SSH open to 0.0.0.0/0 are revoked with an audit trail.",
      stack: ["Cloud Custodian", "CloudTrail", "EventBridge", "Lambda", "Powerpipe"],
      before: ["alert", "ack", "log in", "find", "fix", "verify", "close"],
      after: ["detect", "mark", "sweep"],
      links: [["Case study", "/case-studies/aegis.html"], ["Repo", "https://github.com/Shrinet82/Aegis-Governance-PaC"]],
    },
    {
      id: "heal", verb: "Heal", name: "Aegis Observe",
      line: "So I taught the cluster to open its own PRs.",
      body: "Rule-based signal detection over SigNoz, an LLM that selects one remediation, a human who keeps the veto in Slack, and GitOps that keeps the record. 1st place at the Agents of SigNoz hackathon.",
      stack: ["SigNoz", "MCP", "Slack", "ArgoCD"],
      steps: [["Detect", "SigNoz signals and a log search for known signatures."], ["Decide", "An LLM picks exactly one tool. Low confidence stops here."], ["Ask", "A Slack card: Approve, PR, Reject."], ["Fix", "A pull request with the reasoning, synced by ArgoCD."], ["Verify", "Back under the SLO. The agent traces itself."]],
      links: [["Repo", "https://github.com/Shrinet82/Aegis-Observe-SRE-agent"]],
    },
  ],

  // status: merged | open (in review) | closed (not merged)
  oss: [
    { repo: "openclaw/openclaw", stars: 395719, pr: 7438, title: "Container vulnerability scanning before images are pushed", status: "closed" },
    { repo: "aquasecurity/trivy", stars: 40052, pr: 10169, title: "Remove an unused Insecure field from the RPC ServiceOption", status: "closed" },
    { repo: "anthropics/knowledge-work-plugins", stars: 37655, pr: 14, title: "Architecture docs on commands versus skills", status: "closed" },
    { repo: "nicolargo/glances", stars: 34056, pr: 3858, title: "Support psutil 8.0 without deprecation warnings", status: "merged" },
    { repo: "nicolargo/glances", stars: 34056, pr: 3857, title: "Update the Traefik compose example to v3", status: "merged" },
    { repo: "topoteretes/cognee", stars: 33865, href: "https://github.com/topoteretes/cognee/commits?author=Shrinet82", ref: "main", title: "Native Langfuse wiring through the existing OpenTelemetry pipeline", status: "merged" },
    { repo: "valkey-io/valkey", stars: 28033, pr: 5578, title: "Deflake the BZPOPMIN and BLPOP block-reprocessing timing tests", status: "open" },
    { repo: "netbox-community/netbox", stars: 22036, pr: 23814, title: "Prefetch parent devices in the device API", status: "merged" },
    { repo: "kubernetes-sigs/kubespray", stars: 18875, pr: 13810, title: "Only require cached facts for excluded hosts that are read", status: "open" },
    { repo: "gotify/server", stars: 16260, pr: 1095, title: "User subcommands for admin account recovery", status: "merged" },
    { repo: "kubernetes-sigs/kind", stars: 15671, pr: 4302, title: "Make cluster log export instructions visible in issue templates", status: "merged" },
    { repo: "dexidp/dex", stars: 11293, pr: 5193, title: "Check the SAML Assertion issuer and AudienceRestriction behind a flag", status: "open" },
    { repo: "velero-io/velero", stars: 10403, pr: 10857, title: "Store resourceTimeout in the backup finalizer reconciler", status: "open" },
    { repo: "likec4/likec4", stars: 6468, pr: 2576, title: "Tests for the $exclude predicate in deployment views", status: "merged" },
    { repo: "aquasecurity/tracee", stars: 4699, pr: 5233, title: "Mainline-kernel testing in CI through QEMU", status: "closed" },
    { repo: "aquasecurity/tracee", stars: 4699, pr: 5231, title: "Fix a flaky test in TestEngine_ConsumeSources", status: "closed" },
    { repo: "kubernetes-sigs/kwok", stars: 3238, pr: 1826, title: "Enable pod exec by default in kwokctl", status: "open" },
    { repo: "gotify/website", stars: 182, pr: 110, title: "Docs for admin password recovery with gotify user", status: "merged" },
    { repo: "topoteretes/cognee-integrations", stars: 113, pr: 182, title: "Fix inventory.yml version drift and add a CI consistency check", status: "closed" },
    { repo: "valkey-io/valkey-ci-agent", stars: 3, pr: 177, title: "Optional benchmark label for new backport PRs", status: "open" },
  ],

  studies: [
    { name: "Credit Risk MLOps", tag: "MLOps", line: "Kubeflow pipelines with validation gates, KServe serving, MLflow tracking on K3s.", href: "https://github.com/Shrinet82/ML-OPS" },
    { name: "RootCause", tag: "Observability", line: "A hydroponic farm run like a production service. Dosing cycles are traces; plant health has SLOs.", href: "https://github.com/Shrinet82/rootcause-hydro" },
    { name: "RepoSentinel", tag: "Security", line: "GitHub org webhooks into Kafka, Flink SQL rules, alerts in Slack within seconds.", href: "https://github.com/Shrinet82/reposentinel" },
    { name: "Fraud Detection MLOps", tag: "MLOps", line: "DVC, MLflow and CML on GKE, with drift, fairness and data-poisoning experiments.", href: "https://github.com/Shrinet82/MLOPS-Full-Data-Pipeline" },
    { name: "CaseMind", tag: "Graph RAG", line: "Evidence files become a 3D knowledge graph on Cognee.", href: "https://github.com/Shrinet82/CaseMind" },
    { name: "AI SRE Agent v1", tag: "AIOps", line: "Prometheus alerts, an LLM decision, safe kubectl actions.", href: "https://github.com/Shrinet82/ai-sre-agent" },
    { name: "Vendorroll", tag: "Product", line: "Multi-tenant vendor risk platform with a policy engine that reads like sentences.", href: "https://vendorroll.vercel.app/" },
  ],

  honours: [
    ["Agents of SigNoz Hackathon", "1st place, Aegis Observe"],
    ["IEEE IoT-SIU 2025", "ResCNN intrusion detection for IoT and WSN networks"],
    ["Hangover Part 1 Hackathon", "PR track, top 20"],
    ["Smart India Hackathon", "Finalist"],
    ["Patent, co-filed", "Assistive technology"],
    ["Vice-Chancellor's Award", "Chandigarh University"],
  ],

  training: ["OCI DevOps Professional", "OCI Architect Associate", "OCI Generative AI Professional", "Oracle AI Vector Search Professional", "Linux Foundation LFS162", "Canonical Ubuntu Linux Professional", "Google Cloud Foundations", "Docker Foundations", "PagerDuty DevOps"],
};

window.SITE.fmtStars = n => n >= 1000 ? (n >= 10000 ? Math.round(n / 1000) : (n / 1000).toFixed(1).replace(/\.0$/, "")) + "k" : String(n);
window.SITE.prHref = c => c.href || `https://github.com/${c.repo}/pull/${c.pr}`;
window.SITE.prLabel = c => c.ref || `#${c.pr}`;
window.SITE.url = p => p.startsWith("/") ? window.SITE.base + p : p;
