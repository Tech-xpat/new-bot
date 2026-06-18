module.exports = {
  apps: [
    {
      name: 'proto-bot',
      script: 'index.js',
      interpreter: 'node',
      interpreter_args: '--experimental-vm-modules',
      cwd: './',
      watch: false,
      autorestart: true,
      restart_delay: 3000,
      max_restarts: 10,
      env: {
        NODE_ENV: 'production'
      },
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      error_file: './logs/error.log',
      out_file: './logs/out.log',
      merge_logs: true
    }
  ]
};
