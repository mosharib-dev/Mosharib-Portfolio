import { useEffect, useState } from "react";
import client from "../api/client";
import { profile, skills, experience } from "./profile";
export const defaults = { profile, skills, experience, headline: "I build software that works.", availability: "Open to freelance projects", roles: ["web applications", "REST APIs", "MERN products"] };
export default function useSite() {
  const [site, setSite] = useState(defaults);
  useEffect(() => { client.get("/site").then((r) => r.data?.profile && setSite(r.data)).catch(() => {}); }, []);
  return [site, setSite];
}
