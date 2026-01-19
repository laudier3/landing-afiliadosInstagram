import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Email } from "../entity/Email";
import { sendWelcomeEmail } from "../services/mailService";

export async function createEmail(req: Request, res: Response) {
  const { email, subject } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Email é obrigatório" });
  }

  if (!subject) {
    return res.status(400).json({ error: "Assunto é obrigatório" });
  }

  try {
    const repo = AppDataSource.getRepository(Email);

    const emailExists = await repo.findOneBy({ email });

    if (emailExists) {
      return res.status(409).json({ error: "Email já cadastrado" });
    }

    // SALVA O EMAIL PRIMEIRO
    const saved = await repo.save({ email, subject });

    // TENTA ENVIAR O EMAIL (se falhar, NÃO impede o cadastro)
    try {
      await sendWelcomeEmail(email, subject);
    } catch (err) {
      console.error("Erro ao enviar email:", err);
      // aqui você pode decidir se quer retornar warning ou só logar
    }

    return res.status(201).json({ message: "Email cadastrado com sucesso", data: saved });
  } catch (err) {
    return res.status(500).json({ error: "Erro interno do servidor" });
  }
}

export async function listEmails(req: Request, res: Response) {
  try {
    const repo = AppDataSource.getRepository(Email);
    const emails = await repo.find({
      order: { createdAt: "DESC" }
    });

    return res.status(200).json(emails);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao listar emails" });
  }
}

/**
 * PUT /emails/:id
 * Atualiza email e subject
 */
export async function updateEmail(req: Request, res: Response) {
  const { id } = req.params;
  const { email, subject } = req.body;

  if (!email && !subject) {
    return res.status(400).json({ error: "Informe email ou subject para atualizar" });
  }

  try {
    const repo = AppDataSource.getRepository(Email);

    const emailExists = await repo.findOneBy({ id: Number(id) });

    if (!emailExists) {
      return res.status(404).json({ error: "Email não encontrado" });
    }

    // Atualiza apenas os campos enviados
    if (email) emailExists.email = email;
    if (subject) emailExists.subject = subject;

    const updated = await repo.save(emailExists);

    return res.status(200).json({ message: "Atualizado com sucesso", data: updated });
  } catch (err) {
    return res.status(500).json({ error: "Erro ao atualizar email" });
  }
}

/**
 * DELETE /emails/:id
 * Remove o email
 */
export async function deleteEmail(req: Request, res: Response) {
  const { id } = req.params;

  try {
    const repo = AppDataSource.getRepository(Email);

    const emailExists = await repo.findOneBy({ id: Number(id) });

    if (!emailExists) {
      return res.status(404).json({ error: "Email não encontrado" });
    }

    await repo.remove(emailExists);

    return res.status(200).json({ message: "Email removido com sucesso" });
  } catch (err) {
    return res.status(500).json({ error: "Erro ao remover email" });
  }
}
