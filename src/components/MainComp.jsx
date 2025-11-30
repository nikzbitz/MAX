import { CoreConcepts } from "./CoreConcepts";
import { CORE_CONCEPTS } from "../data";
import { Menu } from "./Menu";

export function Main() {
  return (
    <>
      <section id="core-concepts">
        <h2>Core Concepts</h2>
        <ul>
          {CORE_CONCEPTS.map((conceptItem) => (
            <CoreConcepts {...conceptItem} /> 
          ))}
        </ul>
      </section>
      <Menu />
    </>
  );
}
