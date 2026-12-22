import { readPreviewConfig } from "../config/Config.ts";
import { SearchForm } from "../../components/SearchForm.tsx";

export function WidgetView({ contract }: { readonly contract: unknown }) {
    const { data } = readPreviewConfig(contract);
    return (
        <section className="beachfinder" aria-labelledby="beachfinder-title">
            <SearchForm data={data} />
        </section>
    );
}
