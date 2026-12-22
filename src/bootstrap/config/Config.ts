import type { WidgetActivity } from "@reactedge/framework/activity";
import { parseConfig, type SchemaWidgetConfig } from "./ConfigSchema.ts";
import { parseRuntimeConfig, type SchemaRuntimeConfig } from "./ConfigSchemaRuntime.ts";

export type PreviewWidgetConfig = Readonly<SchemaWidgetConfig & { integrations?: never }>;
export type ResolvedWidgetConfig = Readonly<SchemaWidgetConfig & SchemaRuntimeConfig>;
export type WidgetConfig = ResolvedWidgetConfig;

export const WIDGET_ID = "beachfinder";

export function readPreviewConfig(contract: unknown): PreviewWidgetConfig {
    return Object.freeze(parseConfig(contract));
}

export function readWidgetConfig(
    contract: unknown,
    runtime: unknown,
    activity?: WidgetActivity
): WidgetConfig {
    try {
        const widget = parseConfig(contract);
        const config = resolveConfig(widget, parseRuntimeConfig(runtime));
        activity?.log("bootstrap", "Config resolved", widget);
        return config;
    } catch (error) {
        activity?.log(
            "bootstrap",
            "Invalid widget contract or runtime configuration",
            undefined,
            "error"
        );
        throw error;
    }
}

export function resolveConfig(
    widget: SchemaWidgetConfig,
    runtime: SchemaRuntimeConfig
): WidgetConfig {
    return Object.freeze({ ...widget, integrations: runtime.integrations });
}
