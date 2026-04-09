import { z } from "zod";

export const policySchema = z.object({
  allowedCommands: z.array(
    z.object({
      exe: z.string(),
      argsPrefix: z.array(z.string()).optional(),
    }),
  ),
  defaultTimeoutMs: z.number().positive(),
  cwdSubpaths: z.array(z.string()).optional(),
  envAllowlist: z.array(z.string()).optional(),
});

export type Policy = z.infer<typeof policySchema>;
