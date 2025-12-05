import { IsNotEmpty, IsString } from 'class-validator';

export class CreateChatRoomDto {
    @IsNotEmpty()
    @IsString()
    creatorName: string;
}

export class JoinChatRoomDto {
    @IsNotEmpty()
    @IsString()
    code: string;

    @IsNotEmpty()
    @IsString()
    userName: string;
}

export class SendMessageDto {
    @IsNotEmpty()
    @IsString()
    roomCode: string;

    @IsNotEmpty()
    @IsString()
    content: string;

    @IsNotEmpty()
    @IsString()
    userName: string;
}
