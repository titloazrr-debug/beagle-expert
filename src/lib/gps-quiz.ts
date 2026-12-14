export const GPS_QUIZ_SLUG = "collier-gps";

type GpsVerdict = "optional" | "useful";

/** Règle éditoriale, pas une estimation chiffrée du risque de fugue. */
export function buildGpsResult(answers: Record<string, string>): {
  verdict: GpsVerdict;
  reason: string;
  model: "xs" | "xt" | null;
} {
  const exposed = answers.fugue === "f1" || answers.fugue === "f2";
  const harderToFind = answers.rappel === "r1" || answers.terrain === "t1";
  const useful = exposed || (answers.fugue === "f3" && harderToFind);
  if (!useful) {
    return {
      verdict: "optional",
      reason: answers.fugue === "f4"
        ? "Vous indiquez que votre Beagle reste en laisse ou dans un jardin clos. Gardez ces protections en priorité : un traceur ne devient pas indispensable pour cet usage."
        : "Vous signalez peu d’occasions de fugue, sans difficulté marquée de rappel ni sorties habituelles en grands espaces. Commencez par sécuriser les sorties plutôt que par acheter un traceur.",
      model: null,
    };
  }
  return {
    verdict: "useful",
    reason: exposed
      ? "Votre Beagle s’éloigne déjà en suivant des pistes ou a déjà échappé à votre surveillance. Un GPS peut vous aider à le localiser s’il se retrouve hors de vue."
      : "Votre Beagle s’éloigne rarement, mais un rappel difficile ou les grands espaces peuvent compliquer les recherches. Un GPS peut servir de filet supplémentaire.",
    model: answers.autonomie === "longue" ? "xt" : "xs",
  };
}

export const WEENECT_COST = {
  checkedAt: "14 décembre 2026",
  annual: 90,
  subscriptionUrl: "https://www.weenect.com/fr/fr/abonnements/",
  xs: {
    device: 44.99,
    source: "https://www.weenect.com/fr/fr/collier-gps-chien/?color=none&model=xs",
    label: "Weenect XS",
  },
  xt: {
    device: 49.99,
    source: "https://www.weenect.com/fr/fr/collier-gps-chien/?color=none",
    label: "Weenect XT",
  },
} as const;
