import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    // try listening on the port specified by PORT env or default 3000
    let port = Number(process.env.PORT ?? 3000);
    const maxPort = port + 10; // allow some fallback range

    while (true) {
        try {
            await app.listen(port);
            console.log(`Application is running on: http://localhost:${port}`);
            break; // success
        } catch (err: any) {
            if (err.code === 'EADDRINUSE' && port < maxPort) {
                console.warn(`Port ${port} is in use, trying ${port + 1}...`);
                port += 1;
                continue;
            }
            // rethrow other errors or too many attempts
            throw err;
        }
    }
}
bootstrap().catch((error) => {
    console.error('Error starting the application:', error);
    console.error('Make sure no other process is using the chosen port, or set the PORT environment variable.');
    process.exit(1);
});
