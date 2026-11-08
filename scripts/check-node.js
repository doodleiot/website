const major = Number(process.versions.node.split('.')[0])

if (major < 20) {
  console.error(`This site needs Node.js 20 or newer. This terminal is on Node ${process.versions.node}.`)
  console.error('Node 24 is already installed. Run: nvm use 24.12.0')
  process.exit(1)
}
