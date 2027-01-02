import { getDateByTimezone, getMonthByTimezone, PathHelper, Vcalendar, VcalendarBuilder, Vevent } from '../BaseUtil.ts';
import { getAllCharacters } from './WikiController.ts';
import type { Lang } from './WikiController.ts';
import { ReleaseJsonType } from './type/ReleaseJsonType.ts';
import { existsSync } from '@std/fs/exists';

const suffixs: Record<Lang, string> = {
  CN: '的生日',
  TW: '的生日',
  EN: "'s Birthday",
  JP: '誕生日',
  KR: '의 생일',
};

function getICS(path: PathHelper): Vcalendar {
  if (existsSync(path.icsPath)) {
    return Vcalendar.fromString(Deno.readTextFileSync(path.icsPath));
  } else {
    const builder = new VcalendarBuilder();
    const vcalendar: Vcalendar = builder
      .setVersion('2.0')
      .setProdId('-//SmallZombie//Anything ICS//ZH')
      .setName('星塔旅人生日日历')
      .setRefreshInterval('P1D')
      .setCalScale('GREGORIAN')
      .setTzid('Asia/Shanghai')
      .setTzoffset('+0800')
      .build();
    return vcalendar;
  }
}

async function main(lang: Lang) {
  const ModuleName = `ss-birthday-${lang.toLowerCase()}`;
  const pathHelper = new PathHelper(ModuleName);

  const ics = getICS(pathHelper);
  const json: ReleaseJsonType = [];
  const characters = await getAllCharacters(lang);
  characters.sort((a, b) => a.id.localeCompare(b.id));

  ics.items = ics.items.filter((v) => {
    if (!characters.some((vv) => `${ModuleName}-${vv.id}` === v.uid)) {
      console.log(`[!] Remove "${v.summary}"(${v.uid}) in ICS`);
      ics.hasChanged = true;
      return false;
    }
    return true;
  });

  console.log('[!] Total Characters: ', characters.length);
  for (let i = 0; i < characters.length; i++) {
    const item = characters[i];

    const birthday = item.birthday;
    const birthdayMonth = getMonthByTimezone(birthday, ics.tzid);
    const birthdayDay = getDateByTimezone(birthday, ics.tzid);

    const releaseStr = '20260122';

    const rrule = `FREQ=YEARLY;BYMONTH=${String(birthdayMonth).padStart(2, '0')};BYMONTHDAY=${
      String(birthdayDay).padStart(2, '0')
    }`;

    const itemID = `${ModuleName}-${item.id}`;
    let icsItem = ics.items.find((v) => v.uid === itemID);
    if (!icsItem) {
      icsItem = new Vevent(itemID);
      ics.items.push(icsItem);
    }

    icsItem.dtstart = releaseStr;
    icsItem.rrule = rrule;
    icsItem.summary = item.name + suffixs[lang];

    if (icsItem.hasChanged) {
      console.log(`${i + 1}/${characters.length} Update "${item.name}"(${item.id}) in ICS`);
    }

    json.push({
      id: item.id,
      name: item.name,
      birthday: {
        month: birthdayMonth,
        day: birthdayDay,
      },
    });
  }

  if (ics.hasChanged) {
    Deno.writeTextFileSync(pathHelper.icsPath, ics.toString());
    console.log(`[√] ICS Has Save To "${pathHelper.icsPath}"`);
  } else {
    console.log('[-] No need to save ICS');
  }

  Deno.writeTextFileSync(pathHelper.jsonPath, JSON.stringify(json, null, 4));
  console.log(`[√] JSON Has Save To "${pathHelper.jsonPath}"`);
}

await main('CN');
await main('EN');
await main('JP');
