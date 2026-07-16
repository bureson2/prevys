import styles from "./AboutSection.module.css";

const values = [
  {
    number: "01",
    title: "Poctivé zpracování",
    text: "Každému motivu věnujeme čas od prvního návrhu až po poslední steh.",
  },
  {
    number: "02",
    title: "Cit pro detail",
    text: "Hledáme správnou kombinaci materiálu, nití a provedení pro konkrétní použití.",
  },
  {
    number: "03",
    title: "Osobní přístup",
    text: "Ať jde o jeden kus nebo větší sérii, důležitý je pro nás výsledek, za kterým si stojíme.",
  },
];

export function AboutSection() {
  return (
    <section
      className={styles.about}
      id="o-nas"
      aria-labelledby="o-nas-title"
    >
      <div className={styles.inner}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>O nás</p>
          <h2 id="o-nas-title">Řemeslo, přesnost a radost z výsledku</h2>
        </div>

        <div className={styles.story}>
          <p className={styles.lead}>
            Prevyš vznikl z jednoduché myšlenky: dát textilu osobitost, která
            nezmizí po několika vypráních.
          </p>
          <p>
            Výšivku vnímáme jako spojení tradičního řemesla a moderní
            technologie. Než se stroj rozběhne, společně hledáme řešení, které
            bude dobře fungovat na zvoleném materiálu a zachová charakter
            vašeho návrhu.
          </p>
        </div>

        <ol className={styles.values}>
          {values.map((value) => (
            <li key={value.number}>
              <span className={styles.number} aria-hidden="true">
                {value.number}
              </span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
