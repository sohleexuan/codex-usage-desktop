import dayjs from "dayjs";

export function formatQuotaResetTime(resetsAt: string | number, includeDate: boolean): string {
  return dayjs(resetsAt).format(includeDate ? "D MMM, HH:mm" : "HH:mm");
}



