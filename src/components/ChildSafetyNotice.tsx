import { Link } from "react-router-dom";
import {
  CHILD_SAFETY_EMAIL,
  CHILD_SAFETY_PATH,
} from "../constants/childSafety";

export default function ChildSafetyNotice() {
  return (
    <section
      aria-labelledby="child-safety-notice"
      className="mb-8 bg-white rounded-lg shadow-lg p-6"
    >
      <h2
        id="child-safety-notice"
        className="text-lg font-semibold text-gray-900 p-4 bg-gray-100 rounded-lg mb-4"
      >
        Child Sexual Abuse and Exploitation is prohibited
      </h2>
      <div className="px-4 pb-4">
        <p className="text-gray-700 text-lg mb-2">
          Biffle, operated by Sofnics Tech Labs Pvt. Ltd. (Sofnics Tech Labs),
          prohibits Child Sexual Abuse and Exploitation (CSAE) and Child Sexual
          Abuse Material (CSAM). A minor is anyone under 18. Biffle is an 18+
          platform.
        </p>
        <p className="text-gray-700 text-lg mb-2">
          Users must not create, upload, share, request, or promote sexual
          content involving minors, any sexual depiction of a minor, grooming,
          sexual conversations or sexual role-play involving minors, or any
          other form of child exploitation. This includes real, fictional, and
          AI-generated content, and creating, requesting, sharing, or storing
          CSAM.
        </p>
        <p className="text-gray-700 text-lg mb-2">
          Violations lead to content removal and account suspension. Confirmed
          CSAM is reported to the relevant authorities, including India&apos;s
          cybercrime process where required. Read the full{" "}
          <Link
            to={CHILD_SAFETY_PATH}
            className="text-purple-600 hover:underline"
          >
            Child Safety Standards
          </Link>
          . Report concerns in the Biffle app, or email{" "}
          <a
            href={`mailto:${CHILD_SAFETY_EMAIL}`}
            className="text-purple-600 hover:underline"
          >
            {CHILD_SAFETY_EMAIL}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
