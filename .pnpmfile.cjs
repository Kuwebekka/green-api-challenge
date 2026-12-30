module.exports = {
  hooks: {
    readPackage(pkg) {
      // Hey API 0.99 needs the compiler API removed from TypeScript 7.
      if (pkg.name === "@hey-api/openapi-ts" && pkg.version === "0.99.0") {
        delete pkg.peerDependencies?.typescript;
        pkg.dependencies = { ...pkg.dependencies, typescript: "6.0.3" };
      }
      return pkg;
    },
  },
};
