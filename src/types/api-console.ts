import type { z } from "zod";
import type { fieldsSchema, requestSchemas } from "@/validators/api-console";

export type Method = keyof typeof requestSchemas;
export type Fields = z.input<typeof fieldsSchema>;

export type Result = { success: boolean; text: string };
