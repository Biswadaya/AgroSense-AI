// import app from "./app";

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`🚀 Server running at http://localhost:${PORT}`);
// });

const { spawn } = require('child_process');
const exe = process.env.PYTHON_PATH || 'python';
console.log('trying exe ->', exe);
const p = spawn(exe, ['--version'], { shell: true });
p.stdout.on('data', (d: { toString: () => any; }) => console.log('stdout:', d.toString()));
p.stderr.on('data', (d: { toString: () => any; }) => console.error('stderr:', d.toString()));
p.on('error', (err: { message: any; }) => console.error('spawn error:', err.message));
p.on('close', (code: any) => console.log('close code:', code));
