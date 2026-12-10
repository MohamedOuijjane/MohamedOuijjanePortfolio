import Image from "next/image";
import type { ReactNode } from "react";
import type { BlogBlock } from "@/data/blogs";

/** Renders `code` and **bold** inside a text run. */
function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).filter(Boolean);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[0.9em] text-gray-800"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-fg-strong">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function BlogContent({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="space-y-6 text-lg leading-relaxed text-gray-700">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2
                key={i}
                className="pt-6 text-2xl font-bold text-fg-strong md:text-3xl"
              >
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="pt-2 text-xl font-bold text-fg-strong">
                {block.text}
              </h3>
            );
          case "p":
            return <p key={i}>{renderInline(block.text)}</p>;
          case "ul":
            return (
              <ul key={i} className="list-disc space-y-2 pl-6">
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="list-decimal space-y-2 pl-6">
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </ol>
            );
          case "code":
            return (
              <pre
                key={i}
                className="overflow-x-auto rounded-xl bg-[#0B0F14] p-5 text-sm leading-relaxed text-gray-100 dark:bg-surface dark:text-fg dark:ring-1 dark:ring-border"
              >
                <code className="font-mono">{block.code}</code>
              </pre>
            );
          case "image":
            return (
              <figure key={i} className="my-8">
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-surface">
                  <Image
                    src={block.src}
                    alt={block.alt}
                    width={1600}
                    height={900}
                    className="h-auto w-full"
                    sizes="(max-width: 768px) 100vw, 768px"
                  />
                </div>
                {block.caption && (
                  <figcaption className="mt-3 text-center text-sm text-gray-500">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          case "table":
            return (
              <div
                key={i}
                className="overflow-x-auto rounded-xl border border-gray-200"
              >
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 text-gray-900">
                    <tr>
                      {block.head.map((h, j) => (
                        <th key={j} className="px-4 py-3 font-semibold">
                          {renderInline(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {block.rows.map((row, j) => (
                      <tr key={j}>
                        {row.map((cell, k) => (
                          <td key={k} className="px-4 py-3 align-top">
                            {renderInline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "note":
            return (
              <p
                key={i}
                className="rounded-xl border border-teal-100 bg-teal-50 dark:bg-teal-400/10 px-5 py-4 text-base text-teal-900"
              >
                {renderInline(block.text)}
              </p>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
