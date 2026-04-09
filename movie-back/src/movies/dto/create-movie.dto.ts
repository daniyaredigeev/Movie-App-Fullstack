import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Max, Min, } from 'class-validator';
import { Genre } from 'src/generated/prisma/enums';


export class CreateMovieDto {
    @IsString()
    @IsNotEmpty() // Название не должно быть пустой строкой
    title: string;


@IsString()
@IsOptional() // ОБЯЗАТЕЛЬНО: иначе 400, если описания нет
    description?: string;


    @IsInt()
    @Min(1888) // Первый фильм был снят в 1888 году, так что минимальное значение для года выпуска - 1888
    @Max(new Date().getFullYear()) // Максимальное значение для года выпуска - текущий год
    year: number;
 

    @IsEnum(Genre)
    genre: Genre;


}
