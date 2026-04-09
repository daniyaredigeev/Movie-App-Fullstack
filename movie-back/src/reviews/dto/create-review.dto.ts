import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsInt, Min, Max, IsOptional } from 'class-validator';




export class CreateReviewDto {

@IsInt()
@Min(1)
@Max(10)
    rating: number;


@IsString()
@IsOptional()
    comment?: string;


   

    @IsString()
    movieId: string;








}
