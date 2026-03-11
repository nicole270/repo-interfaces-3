import { Module } from '@nestjs/common';

import { UserModule } from './user/user.module';
import { RoleModule } from './role/role.module';
import { PermissionsModule } from './permissions/permissions.module';
import { RolePermissionsModule } from './role_permissions/role_permissions.module';
import { ParticipantsModule } from './participants/participants.module';
import { SessionsModule } from './sessions/sessions.module';
import { GamesModule } from './games/games.module';
import { CommentsModule } from './comments/comments.module';

@Module({
    imports: [UserModule, RoleModule, PermissionsModule, RolePermissionsModule, ParticipantsModule, SessionsModule, GamesModule, CommentsModule],
})
export class AuthModule {}