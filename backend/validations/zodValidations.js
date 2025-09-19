import { z } from "zod";
export const urlValidation = z.object({
  url: z.url().min(1, { message: "Url is required field." }),
  validity: z.optional(z.number({message:"Only numerical values are valid."})), // adjust type as needed
  shortcode: z.string().min(1, { message: "Short Code is required field." }),
});
