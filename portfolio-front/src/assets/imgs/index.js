import banner1 from "./banner-1.jpg";
import banner2 from "./banner-2.jpg";
import bannerHero from "./banner-hero.png";
import bibliotecaProject from "./biblioteca-project.jpg";
import cemterioProject from "./cemterio-project.jpg";
import dzProject from "./dz-project.jpg";
import fotoPessoal2 from "./foto-pessoal-2.jpg";
import hero from "./hero.png";
import litera1 from "./litera-1.jpg";
import litera2 from "./litera-2.jpg";
import logoBranca from "./logo-branca.png";
import logoPreta from "./logo-preta.png";
import portalProject from "./portal-project.jpg";

export {
  banner1,
  banner2,
  bannerHero,
  bibliotecaProject,
  cemterioProject,
  dzProject,
  fotoPessoal2,
  hero,
  litera1,
  litera2,
  logoBranca,
  logoPreta,
  portalProject,
};

const localImagesByName = {
  "banner-1.jpg": banner1,
  "banner-2.jpg": banner2,
  "banner-hero.png": bannerHero,
  "biblioteca-project.jpg": bibliotecaProject,
  "cemterio-project.jpg": cemterioProject,
  "dz-project.jpg": dzProject,
  "foto-pessoal-2.jpg": fotoPessoal2,
  "hero.png": hero,
  "litera-1.jpg": litera1,
  "litera-2.jpg": litera2,
  "logo-branca.png": logoBranca,
  "logo-preta.png": logoPreta,
  "portal-project.jpg": portalProject,
};

/**
 * Resolve caminhos locais (ex.: "/src/assets/imgs/dz-project.jpg" ou "dz-project.jpg")
 * para a URL gerada pelo Vite no build de produção.
 * URLs externas (http/https/data/blob) são mantidas intactas.
 */
export function resolveImageUrl(src) {
  if (!src || typeof src !== "string") return "";

  const trimmed = src.trim();
  if (/^(https?:|data:|blob:)/i.test(trimmed)) {
    return trimmed;
  }

  const normalized = trimmed.replace(/\\/g, "/");
  const fileName = normalized.split("/").pop();

  if (fileName && localImagesByName[fileName]) {
    return localImagesByName[fileName];
  }

  return trimmed;
}
