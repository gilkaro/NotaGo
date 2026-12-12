import { Directory, File, Paths } from "expo-file-system";

export type DocumentoDanfe = {
  name: string;
  type: string;
  format: "BASE64";
  data: string;
};

export type ResultadoConsultaNota = {
  status: number;
  dados: string;
  documento?: DocumentoDanfe;
};

type RespostaApi = {
  sucesso: boolean;
  status?: number;
  dados?: string;
  mensagem?: string;
  documento?: unknown;
};

const consultasEmMemoria = new Map<string, ResultadoConsultaNota>();

function isRespostaApi(value: unknown): value is RespostaApi {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const resposta = value as Record<string, unknown>;

  return (
    typeof resposta.sucesso === "boolean" &&
    (resposta.status === undefined || typeof resposta.status === "number") &&
    (resposta.dados === undefined || typeof resposta.dados === "string") &&
    (resposta.mensagem === undefined || typeof resposta.mensagem === "string")
  );
}

function isDocumentoDanfe(value: unknown): value is DocumentoDanfe {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const documento = value as Record<string, unknown>;

  return (
    typeof documento.name === "string" &&
    typeof documento.type === "string" &&
    documento.format === "BASE64" &&
    typeof documento.data === "string" &&
    documento.data.length > 0
  );
}

function extrairDocumentoDanfe(dados: string): DocumentoDanfe | undefined {
  try {
    const parsed: unknown = JSON.parse(dados);
    return isDocumentoDanfe(parsed) ? parsed : undefined;
  } catch {
    return undefined;
  }
}

function obterDiretorioDanfe(): Directory {
  return new Directory(Paths.cache, "danfe");
}

function obterArquivoDanfe(chave: string): File {
  return new File(obterDiretorioDanfe(), `${chave}.pdf`);
}

export async function buscarDanfeEmCache(chave: string): Promise<File | null> {
  const arquivo = obterArquivoDanfe(chave);
  return arquivo.exists && arquivo.size > 0 ? arquivo : null;
}

export async function salvarDanfeEmCache(
  chave: string,
  documento: DocumentoDanfe,
): Promise<File> {
  const base64 = documento.data.replace(/\s/g, "");

  if (
    !/^[A-Za-z0-9+/]*={0,2}$/.test(base64) ||
    base64.length % 4 === 1 ||
    !base64.startsWith("JVBERi0")
  ) {
    throw new Error("O conteúdo recebido não é um PDF válido.");
  }

  const diretorio = obterDiretorioDanfe();
  if (!diretorio.exists) {
    diretorio.create({ idempotent: true, intermediates: true });
  }

  const arquivo = obterArquivoDanfe(chave);
  await arquivo.write(base64, { encoding: "base64" });

  if (!arquivo.exists || arquivo.size === 0) {
    throw new Error("Não foi possível salvar o PDF no dispositivo.");
  }

  return arquivo;
}

export async function consultarNota(chave: string): Promise<ResultadoConsultaNota> {
  const consultaEmCache = consultasEmMemoria.get(chave);
  if (consultaEmCache) {
    return consultaEmCache;
  }

  const apiUrl = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/+$/, "");

  if (!apiUrl) {
    throw new Error(
      "Configure EXPO_PUBLIC_API_URL com o endereço da API NotaGo.",
    );
  }

  const resposta = await fetch(
    `${apiUrl}/notas/${encodeURIComponent(chave)}`,
    { method: "PUT", headers: { Accept: "application/json" } },
  );
  const corpo: unknown = await resposta.json();

  if (!isRespostaApi(corpo)) {
    throw new Error(`Resposta inválida da API NotaGo (HTTP ${resposta.status}).`);
  }

  if (!resposta.ok || !corpo.sucesso) {
    throw new Error(
      corpo.mensagem ??
        corpo.dados ??
        `A API NotaGo respondeu com HTTP ${resposta.status}.`,
    );
  }

  const documento = corpo.dados ? extrairDocumentoDanfe(corpo.dados) : undefined;
  const resultado = {
    status: corpo.status ?? resposta.status,
    dados: documento ? "" : corpo.dados ?? "",
    documento,
  };

  consultasEmMemoria.set(chave, {
    ...resultado,
    documento: undefined,
  });
  return resultado;
}

export async function obterDanfe(
  chave: string,
  documentoDisponivel?: DocumentoDanfe,
): Promise<File> {
  const arquivoEmCache = await buscarDanfeEmCache(chave);
  if (arquivoEmCache) {
    return arquivoEmCache;
  }

  const documento = documentoDisponivel ?? (await baixarDanfeDaApi(chave));
  return salvarDanfeEmCache(chave, documento);
}

async function baixarDanfeDaApi(chave: string): Promise<DocumentoDanfe> {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/+$/, "");

  if (!apiUrl) {
    throw new Error(
      "Configure EXPO_PUBLIC_API_URL com o endereço da API NotaGo.",
    );
  }

  const resposta = await fetch(
    `${apiUrl}/notas/${encodeURIComponent(chave)}/pdf`,
    { headers: { Accept: "application/json" } },
  );

  let corpo: unknown;
  try {
    corpo = await resposta.json();
  } catch {
    throw new Error("A API NotaGo retornou uma resposta inválida para o PDF.");
  }

  if (typeof corpo !== "object" || corpo === null) {
    throw new Error("A API NotaGo retornou uma resposta inválida para o PDF.");
  }

  const respostaApi = corpo as Record<string, unknown>;
  if (respostaApi.sucesso !== true) {
    throw new Error(
      typeof respostaApi.mensagem === "string"
        ? respostaApi.mensagem
        : `Não foi possível baixar o DANFE (HTTP ${resposta.status}).`,
    );
  }

  if (!resposta.ok || !isDocumentoDanfe(respostaApi.documento)) {
    throw new Error(
      `A API NotaGo retornou um PDF inválido (HTTP ${resposta.status}).`,
    );
  }

  return respostaApi.documento;
}
