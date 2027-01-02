import { CharacterType } from './type/CharacterType.ts';
import { retryFetch } from '../BaseUtil.ts';

type Lang = 'CN' | 'TW' | 'EN' | 'JP' | 'KR';

async function getAllCharacters(lang: Lang): Promise<CharacterType[]> {
  const data = await retryFetch(
    `https://stella.ennead.cc/api/stella/characters?lang=${lang}`,
  ).then((res) => res.json()) as {
    id: number;
    name: string;
    description: string;
    birthday: string | null; // 8.8
  }[];

  const characters: CharacterType[] = data
    .filter((v) => v.birthday)
    .map((v) => {
      const [month, day] = v.birthday!.split('.');
      const birthday = new Date(`${month}/${day} UTC+0800`);

      return {
        id: v.id.toString(),
        name: v.name,
        birthday,
      };
    });

  return characters;
}

export { getAllCharacters };
export type { Lang };
