export default ({command,isPreview}) => ({
  base: command === 'build' || isPreview ? '/just-a-quick-sync/' : '/',
  optimizeDeps: {exclude:['three']},
  build: {rollupOptions:{output:{manualChunks:{three:['three']}}}}
})