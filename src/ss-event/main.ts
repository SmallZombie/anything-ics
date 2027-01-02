import { Vcalendar, VcalendarBuilder, Vevent } from '../BaseUtil.ts';
import { getAllEvents } from './WikiController.ts';
import type { Lang } from './WikiController.ts';
import { ReleaseJsonType } from './type/ReleaseJsonType.ts';
import { existsSync } from '@std/fs/exists';
import { PathHelper } from '../BaseUtil.ts';

function getICS(path: PathHelper): Vcalendar {
  if (existsSync(path.icsPath)) {
    return Vcalendar.fromString(Deno.readTextFileSync(path.icsPath));
  } else {
    const builder = new VcalendarBuilder();
    const vcalendar: Vcalendar = builder
      .setVersion('2.0')
      .setProdId('-//SmallZombie//Anything ICS//ZH')
      .setName('星塔旅人活动日历')
      .setRefreshInterval('P1D')
      .setCalScale('GREGORIAN')
      .setTzid('Asia/Shanghai')
      .setTzoffset('+0800')
      .build();
    return vcalendar;
  }
}

async function main(lang: Lang) {
  const ModuleName = `ss-event-${lang.toLowerCase()}`;
  const pathHelper = new PathHelper(ModuleName);

  const ics = getICS(pathHelper);
  const json: ReleaseJsonType = [];
  const events = await getAllEvents(lang);
  events.sort((a, b) => a.id.localeCompare(b.id));

  ics.items = ics.items.filter((v) => {
    if (!events.some((vv) => `${ModuleName}-${vv.id}` === v.uid)) {
      console.log(`[!] Remove "${v.summary}"(${v.uid}) in ICS`);
      ics.hasChanged = true;
      return false;
    }
    return true;
  });

  console.log('[!] Total Events: ', events.length);
  for (let i = 0; i < events.length; i++) {
    const item = events[i];
    const itemID = `${ModuleName}-${item.id}`;
    let icsItem = ics.items.find((v) => v.uid === itemID);
    if (!icsItem) {
      icsItem = new Vevent(itemID);
      ics.items.push(icsItem);
    }

    icsItem.dtstart = ics.dateToDateTime(item.start);
    icsItem.dtend = ics.dateToDateTime(item.end);
    icsItem.summary = item.name;
    icsItem.description = item.description;

    if (icsItem.hasChanged) {
      console.log(`${i + 1}/${events.length} Update "${item.name}"(${item.id}) in ICS`);
    }

    json.push({
      id: item.id,
      name: item.name,
      start: item.start.toISOString(),
      end: item.end.toISOString(),
      description: item.description,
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
