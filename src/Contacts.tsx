import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  message: z.string().min(8, "At least 8 characters"),
});

function Contacts() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  return (
    <section id="contatti" className="contacts">
      <h2>CONTATTI</h2>
      <p> Per informazioni e richieste di collaborazione</p>
       <p>
        <a href="mailto:saragarau02@gmail.com">
           saragarau02@gmail.com
        </a>
      </p>

      <form onSubmit={handleSubmit((data) => console.log(data))}>
        <input {...register("name")} placeholder="Name" />
        <p className="error">{errors.name?.message}</p>

        <input {...register("email")} placeholder="Email" />
        <p className="error">{errors.email?.message}</p>

        <input {...register("message")} placeholder="Message" />
        <p className="error">{errors.message?.message}</p>

        <button type="submit">Submit</button>
      </form>
    </section>
    );
    }   
export default Contacts;