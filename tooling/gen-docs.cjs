const { rm, copyFile } = require('fs/promises');
const path = require('path');
const TypeDoc = require('typedoc');
const MY_FILES = ['README.md', 'modules.md'];

async function main() {
  // An existing modules.md would make typedoc rewrite README.base.md's links to _media/.
  await rm(path.join(__dirname, '../modules.md'), { force: true });

  const app = await TypeDoc.Application.bootstrapWithPlugins({
    entryPoints: ['lib/boolchain.ts'],
    plugin: ['typedoc-plugin-markdown'],
    readme: path.join(__dirname, '../README.base.md'),
    githubPages: false,
    gitRevision: 'main',
    hideGenerator: true,
    jsDocCompatibility: true,
    //titleLink: undefined,
    exclude: ['**/node_modules/**/*.*'],
    outputFileStrategy: 'modules',
    modulesFileName: 'modules',
    outputs: [{ name: 'markdown', path: path.join(__dirname, './temp') }],
  });
  const project = await app.convert();
  if (project) {
    await app.generateOutputs(project);

    await Promise.all(
      MY_FILES.map(
        async (file) =>
          await copyFile(
            path.join(__dirname, './temp', file),
            path.join(__dirname, '../', file),
          ),
      ),
    );
  }
}

main().catch(console.error);
