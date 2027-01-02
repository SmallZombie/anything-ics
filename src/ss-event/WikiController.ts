import { EventType } from './type/EventType.ts';
import { retryFetch } from '../BaseUtil.ts';

type Lang = 'CN' | 'TW' | 'EN' | 'JP' | 'KR';

type Event = {
  id: number;
  title: string;
  description: string | null;
  // 2026-12-22T12:00:00+08:00
  startTime: string;
  endTime: string;
  // claimEndTime: string,
};

// 备选数据源
// https://stellasora.wikiru.jp/
// https://stellasora.miraheze.org/wiki/Stella_Sora_Wiki
async function getAllEvents(lang: Lang): Promise<EventType[]> {
  const eventData = await retryFetch(
    `https://stella.ennead.cc/api/stella/events?lang=${lang}`,
  ).then((res) => res.json()) as {
    current: Event[];
    upcoming: Event[];
    ended: Event[];
  };

  const challengeData = await retryFetch(
    `https://stella.ennead.cc/api/challenges?lang=${lang}`,
  ).then((res) => res.json()) as {
    challenges: Event[];
  };

  const events: EventType[] = [
    ...eventData.current,
    ...eventData.upcoming,
    ...eventData.ended,
    ...challengeData.challenges,
  ].map((v) => {
    return {
      id: v.id.toString(),
      name: v.title,
      description: v.description?.replaceAll('\n', '')?.replaceAll('\u000b', ''),
      start: new Date(v.startTime),
      end: new Date(v.endTime),
    };
  });

  return events;
}

export { getAllEvents };
export type { Lang };
