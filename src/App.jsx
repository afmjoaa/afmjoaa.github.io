import { Colophon, Contents, Cover, RunningHead } from "./book";
import { Appendix, Practice, Publications, Record, Research, Systems } from "./chapters";
import { useReadingPosition, useSections } from "./useBook";

export default function App() {
  const position = useReadingPosition();
  const { allOpen, toggleAll } = useSections();

  return (
    <>
      <RunningHead {...position} />
      <Cover />
      <main>
        <Contents allOpen={allOpen} onToggleAll={toggleAll} />
        <Research />
        <Publications />
        <Systems />
        <Practice />
        <Record />
        <Appendix />
      </main>
      <Colophon />
    </>
  );
}
