/** Built-in review reasons stored on proposals. Keep their wording recognizable in existing rows. */
export const reviewReasons = {
  unavailable:
    "Not applied: no AI account here could review it. Add one with an API key in Settings › AI and usage, or make the change yourself.",
  unavailableLegacy: "It couldn't be reviewed now, so it wasn't applied.",
  noAnswer: "The review gave no answer.",
  leftOut: "Left out after review.",
  contentChecks: "The rule it made was refused by the content checks.",
  noRule: "The lesson didn't make a rule that fits the current text.",
  noPermission: "Nobody in the workspace may make this change.",
} as const;
