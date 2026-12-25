import {
  handleContactMethodNotAllowed,
  handleContactPost,
  type ContactEnv,
} from "../../lib/contact-handler";

interface PagesContext {
  request: Request;
  env: ContactEnv;
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  return handleContactPost(context.request, context.env);
}

export async function onRequestGet(): Promise<Response> {
  return handleContactMethodNotAllowed();
}
