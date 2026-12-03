// TypeScript 7 ships no JS compiler API. typedoc needs it, so it gets
// TypeScript 6 instead of the project's `typescript` peer.
// ponytail: drop once typedoc supports TS 7.
module.exports = {
  hooks: {
    readPackage(pkg) {
      if (pkg.name === 'typedoc') {
        delete pkg.peerDependencies.typescript;
        pkg.dependencies = {
          ...pkg.dependencies,
          typescript: 'npm:@typescript/typescript6@6.0.2',
        };
      }
      return pkg;
    },
  },
};
