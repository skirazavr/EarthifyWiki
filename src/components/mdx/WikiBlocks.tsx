import type { ReactNode } from "react";

export interface InfoboxRow {
  label: string;
  value: ReactNode;
}

export function Infobox({
  title,
  image,
  alt,
  rows,
}: {
  title: string;
  image?: string;
  alt?: string;
  rows: InfoboxRow[];
}) {
  return (
    <aside className="infobox">
      <div className="ibox-title">{title}</div>
      {image && (
        <div className="img">
          <img src={image} alt={alt ?? title} />
        </div>
      )}
      <table>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <td>{row.label}</td>
              <td>{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </aside>
  );
}

export function Recipe({
  type = "crafting",
  slots,
}: {
  type?: "crafting" | "extractor";
  slots: Record<string, string>;
}) {
  const dataProps: Record<string, string> = { "data-type": type };
  for (const [k, v] of Object.entries(slots)) {
    dataProps[`data-${k}`] = v;
  }
  return (
    <div className="recipe-wrapper">
      <div className="recipe-image" {...dataProps} />
    </div>
  );
}

export function DropsTable({
  rows,
}: {
  rows: Array<{ item: ReactNode; icon?: string; chance: ReactNode }>;
}) {
  return (
    <table className="drops-table">
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            <td>
              {r.icon && <img src={r.icon} alt="" />}
              {r.item}
            </td>
            <td>{r.chance}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function TagBadge({ children }: { children: ReactNode }) {
  return <span className="tag-badge">{children}</span>;
}

export const MDX_WIKI_COMPONENTS = {
  Infobox,
  Recipe,
  DropsTable,
  TagBadge,
};
