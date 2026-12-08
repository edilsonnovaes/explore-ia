import { Suspense } from "react";
import ConfettiCelebration from "./confetti-celebration";

async function getPublishedContentCount() {
  const response = await fetch(
    "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new",
    { next: { revalidate: 300 } },
  );

  if (!response.ok) {
    throw new Error(
      `Não foi possível consultar a API do TabNews: ${response.status}`,
    );
  }

  const totalRows = response.headers.get("x-pagination-total-rows");
  const count = Number(totalRows);

  if (!totalRows || !Number.isSafeInteger(count)) {
    throw new Error(
      "A API do TabNews não retornou o total de conteúdos publicados.",
    );
  }

  return count;
}

async function getPublishedContentCountOrNull() {
  try {
    return await getPublishedContentCount();
  } catch {
    return null;
  }
}

async function PublishedContentCount() {
  const publishedContentCount = await getPublishedContentCountOrNull();

  if (publishedContentCount === null) {
    return (
      <p className="content-count">
        Confira os conteúdos publicados no TabNews
      </p>
    );
  }

  return (
    <p className="content-count">
      <strong>{publishedContentCount.toLocaleString("pt-BR")}</strong> conteúdos
      publicados no TabNews
    </p>
  );
}

function PublishedContentCountFallback() {
  return (
    <p
      className="content-count content-count-loading"
      aria-label="Carregando total de conteúdos"
    >
      <span className="content-count-skeleton" aria-hidden="true" />
      conteúdos publicados no TabNews
    </p>
  );
}

export default function Home() {
  return (
    <main className="page">
      <ConfettiCelebration />
      <section className="construction">
        <p className="eyebrow">Uma novidade está sendo preparada</p>
        <h1>Home quebrada de propósito</h1>
        <p className="description">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>
        <Suspense fallback={<PublishedContentCountFallback />}>
          <PublishedContentCount />
        </Suspense>
        <a className="site-link" href="https://www.tabnews.com.br">
          Acesse o site oficial
        </a>
      </section>
    </main>
  );
}
