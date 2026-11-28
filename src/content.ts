// ✏️ EDIT HERE — everything personal lives in this one file.

/** Her name. Leave empty ("") to use the default salutation "My princess". */
export const HER_NAME = "";

/** Your sign-off at the bottom of the letter. */
export const SIGN_OFF = "Forever yours ♡";

/**
 * THE LETTER — paste the letter you already gave her here.
 * Each string in the array becomes its own paragraph.
 */
export const LETTER_PARAGRAPHS: string[] = [
  "[Paste the letter I already gave her here]",
];

export const SALUTATION = HER_NAME.trim() ? `My ${HER_NAME.trim()},` : "My princess,";
