export const sudo = (): string => {
  return `Permission denied: user is not in the sudoers file. This incident will be reported.`;
};
