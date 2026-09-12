import { type JSX, splitProps } from "solid-js";

export interface LinkProps extends JSX.AnchorHTMLAttributes<HTMLAnchorElement> {
  noUnderline?: boolean;
}

export function Link(props: LinkProps) {
  const [own, rest] = splitProps(props, ["classList", "noUnderline"]);

  const childIsImg = isChildAnImage(rest.children);

  return (
    // eslint-disable-next-line jsx-a11y/anchor-has-content
    <a
      classList={{
        ...own.classList,
        // Underline colour is themed globally in base.css; `no-underline`
        // is the only override this component needs to express.
        "no-underline": !!own.noUnderline,
        "zaduma-image-box": childIsImg,
      }}
      {...rest}
    />
  );
}

function isChildAnImage(children: JSX.Element) {
  if (!children || typeof children !== "object") return false;

  // A child can be a JSX element or an stringified Astro slot.
  if ("type" in children) return children.type === "img";
  if ("t" in children) {
    let t = children.t as string;
    if (t.startsWith("<astro-")) t = t.slice(t.indexOf(">") + 1, -1);
    return t.startsWith(`<img `) || t.startsWith(`<span zaduma-image`);
  }

  return false;
}
