import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h2: (props) => <h2 className="mt-10 mb-3 text-xl font-semibold tracking-tight" {...props} />,
  h3: (props) => <h3 className="mt-8 mb-2 text-lg font-semibold" {...props} />,
  p: (props) => <p className="my-4 text-[17px] leading-8 text-muted-foreground" {...props} />,
  a: (props) => (
    <a className="font-medium text-foreground underline decoration-forest/40 underline-offset-4 transition-colors hover:decoration-forest" {...props} />
  ),
  ul: (props) => (
    <ul className="my-4 list-disc space-y-2 pl-6 text-[17px] text-muted-foreground" {...props} />
  ),
  ol: (props) => (
    <ol className="my-4 list-decimal space-y-2 pl-6 text-[17px] text-muted-foreground" {...props} />
  ),
  strong: (props) => <strong className="font-medium text-foreground" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
