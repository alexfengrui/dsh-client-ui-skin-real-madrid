// Host-side plugin surface for the Real Madrid skin.
//
// The skin itself is purely browser-side: the client bundle is discovered via
// this package's exports["./client"] + dsh.client declaration and served to
// the browser by the module loader. Cordis still requires every loader row to
// resolve to a valid plugin (function or object with `apply`), so provide a
// default-exported plugin object — some loader paths read `.default` directly.
function apply() {
  // Intentionally empty: no Host services, settings, or routes are needed.
}

const plugin = { apply };

export default plugin;
export { apply, plugin };
