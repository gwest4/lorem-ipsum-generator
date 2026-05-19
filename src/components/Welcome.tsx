import { useState } from "react";

export default function Welcome() {
  const [active, setActive] = useState(true);

  return (
    <>
      <div className={`overlay blur ${active && "active"}`} />
      <dialog className={`large-width ${active && "active"}`}>
        <h3>
          <small>Welcome to</small>
          <br />
          Local Ipsum
        </h3>
        <p>Generate your lorem ipsum content, all on-device.</p>
        <nav className="right-align no-space">
          <button className="transparent link" onClick={() => setActive(false)}>
            Get started
          </button>
        </nav>
      </dialog>
    </>
  );
}
