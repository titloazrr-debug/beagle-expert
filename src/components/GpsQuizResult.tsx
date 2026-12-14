"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { AffiliateDisclaimer } from "@/components/legal/AffiliateDisclaimer";
import { Button } from "@/components/ui/button";
import { GpsAnalytics } from "@/lib/analytics";
import { buildGpsResult, WEENECT_COST } from "@/lib/gps-quiz";
import {
  WEENECT_PROMO_CODE,
  WEENECT_XS_DOG_URL,
  WEENECT_XT_DOG_URL,
} from "@/lib/partners/weenect";

const euro = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

export function GpsQuizResult({
  answers,
  onRestart,
}: {
  answers: Record<string, string>;
  onRestart: () => void;
}) {
  const { verdict, reason, model } = buildGpsResult(answers);
  useEffect(() => {
    GpsAnalytics.resultView(verdict);
  }, [verdict]);
  const pricing = model ? WEENECT_COST[model] : null;
  return (
    <div className="space-y-5">
      <section
        aria-labelledby="gps-verdict"
        data-gps-verdict={verdict}
        className="overflow-hidden rounded-3xl border border-primary/25 bg-card shadow-sm"
      >
        <div className="bg-primary px-6 py-6 text-primary-foreground">
          <p className="text-sm font-bold">Votre résultat</p>
          <h2 id="gps-verdict" className="mt-1 text-2xl font-extrabold sm:text-3xl">
            {verdict === "useful" ? "GPS utile en complément" : "GPS optionnel"}
          </h2>
        </div>
        <div className="space-y-4 p-6">
          <p>{reason}</p>
          <p>
            Le GPS aide à retrouver un chien, pas à l’empêcher de partir. Vérifiez
            le portail et la clôture, utilisez un harnais bien ajusté et une longe,
            et assurez-vous que vos coordonnées d’identification sont à jour.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            <Link href="/fiche/education-comportement" className="font-semibold text-primary underline underline-offset-4">
              Travailler le rappel
            </Link>
            <Link href="/quiz/harnais-beagle" className="font-semibold text-primary underline underline-offset-4">
              Choisir harnais et longe
            </Link>
          </div>
        </div>
      </section>

      {model && pricing && (
        <section aria-labelledby="gps-model" className="space-y-4 rounded-3xl border border-border bg-card p-6">
          <p className="text-sm font-bold text-muted-foreground">Sélection limitée à Weenect XS et XT</p>
          <h3 id="gps-model" className="text-xl font-extrabold">{pricing.label}</h3>
          <p>
            {model === "xt"
              ? "Pour des sorties longues sans recharge, le XT privilégie l’autonomie. Ce modèle est prévu pour les chiens d’au moins 7 kg."
              : "Pour les sorties du quotidien, le XS privilégie la légèreté. Ce modèle est prévu pour les chiens d’au moins 3 kg."}
            {" "}Vérifiez aussi la couverture mobile sur vos lieux de sortie.
          </p>
          <div className="space-y-1 rounded-xl bg-muted/50 p-4">
            <p className="font-bold">
              {euro.format(pricing.device + WEENECT_COST.annual)} sur 12 mois, hors promotion
            </p>
            <p className="text-sm">
              <a className="underline" href={pricing.source}>{euro.format(pricing.device)} pour le boîtier</a>
              {" + "}
              <a className="underline" href={WEENECT_COST.subscriptionUrl}>{euro.format(WEENECT_COST.annual)} pour l’abonnement annuel obligatoire</a>.
              {" "}Tarifs fabricant relevés le {WEENECT_COST.checkedAt}, hors options.
            </p>
          </div>
          <AffiliateDisclaimer showLegalLink />
          <p className="text-sm">
            Code partenaire <strong>{WEENECT_PROMO_CODE}</strong> : vérifiez son
            application et le total au panier avant de commander.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Button asChild>
              <a
                href={model === "xs" ? WEENECT_XS_DOG_URL : WEENECT_XT_DOG_URL}
                rel="sponsored noopener noreferrer"
                target="_blank"
                onClick={() => GpsAnalytics.affiliateClick(model)}
              >
                Voir le {pricing.label}
              </a>
            </Button>
            <Link href="/fiche/collier-gps-beagle" className="text-sm font-semibold text-primary underline underline-offset-4">
              Comparer aussi avec Tractive
            </Link>
          </div>
        </section>
      )}

      <Button variant="outline" type="button" onClick={onRestart}>
        <RotateCcw className="size-4" aria-hidden />
        Recommencer le quiz
      </Button>
    </div>
  );
}
