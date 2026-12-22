import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import {
  CHILD_SAFETY_EMAIL,
  CHILD_SAFETY_PATH,
} from "../constants/childSafety";

export default function ChildSafetyNotice() {
  return (
    <section
      aria-labelledby="child-safety-notice"
      className="mb-6 rounded-2xl border border-[#eadcf6] bg-white p-5"
    >
      <h2
        id="child-safety-notice"
        className="mb-3 flex items-center gap-2 font-display text-lg font-semibold text-[#14081f]"
      >
        <ShieldAlert className="size-5 text-[#7a2be2]" />
        Child Sexual Abuse and Exploitation is prohibited
      </h2>
      <div className="space-y-2 text-[15px] leading-7 text-[#3d2d52]">
        <p>
          Biffle, operated by Sofnics Tech Labs Pvt. Ltd. (Sofnics Tech Labs),
          prohibits Child Sexual Abuse and Exploitation (CSAE) and Child Sexual
          Abuse Material (CSAM). A minor is anyone under 18. Biffle is an 18+
          platform.
        </p>
        <p>
          Users must not create, upload, share, request, or promote sexual
          content involving minors, any sexual depiction of a minor, grooming,
          sexual conversations or sexual role-play involving minors, or any
          other form of child exploitation. This includes real, fictional, and
          AI-generated content, and creating, requesting, sharing, or storing
          CSAM.
        </p>
        <p>
          Violations lead to content removal and account suspension. Confirmed
          CSAM is reported to the relevant authorities, including India&apos;s
          cybercrime process where required. Read the full{" "}
          <Link
            to={CHILD_SAFETY_PATH}
            className="font-semibold text-[#7a2be2] hover:underline"
          >
            Child Safety Standards
          </Link>
          . Report concerns in the Biffle app, or email{" "}
          <a
            href={`mailto:${CHILD_SAFETY_EMAIL}`}
            className="font-semibold text-[#7a2be2] hover:underline"
          >
            {CHILD_SAFETY_EMAIL}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
