import re
import json

raw_text_1 = """
1: const questions = [
2:   {
3:     id: '43c98ce8-a07a-4dc2-80f6-c1b2a2485f06',
4:     text: '杞人忧天',
5:     keyed: 'plus',
6:     domain: 'N',
7:     facet: 1
8:   },
9:   {
10:     id: 'd50a597f-632b-4f7b-89e6-6d85b50fd1c9',
11:     text: '平易近人',
12:     keyed: 'plus',
13:     domain: 'E',
14:     facet: 1
15:   },
16:   {
17:     id: '888dd864-7449-4e96-8d5c-7a439603ea91',
18:     text: '天马行空',
19:     keyed: 'plus',
20:     domain: 'O',
21:     facet: 1
22:   },
23:   {
24:     id: 'ce2fbbf8-7a97-4199-bda5-117e4ecdf3b6',
25:     text: '推心置腹',
26:     keyed: 'plus',
27:     domain: 'A',
28:     facet: 1
29:   },
30:   {
31:     id: 'c7f53c3c-2e77-432f-bb71-7470b67d3aa9',
32:     text: '不辱使命',
33:     keyed: 'plus',
34:     domain: 'C',
35:     facet: 1
36:   },
37:   {
38:     id: '48ad12ce-470e-4339-90ac-ea8c43a0103e',
39:     text: '易怒',
40:     keyed: 'plus',
41:     domain: 'N',
42:     facet: 2
43:   },
44:   {
45:     id: '458f3957-2359-4077-ade1-34525d633063',
46:     text: '喜欢参加大型聚会',
47:     keyed: 'plus',
48:     domain: 'E',
49:     facet: 2
50:   },
51:   {
52:     id: '58d571e5-d725-4cf8-a438-32c16ee28eb6',
53:     text: '相信艺术的重要性',
54:     keyed: 'plus',
55:     domain: 'O',
56:     facet: 2
57:   },
58:   {
59:     id: '0cf79e27-e702-45c2-9471-04ac96b58e0e',
60:     text: '借刀杀人',
61:     keyed: 'minus',
62:     domain: 'A',
63:     facet: 2
64:   },
65:   {
66:     id: 'cda1ca17-b599-4561-a6cd-ff9d36062d27',
67:     text: '洁身自好',
68:     keyed: 'plus',
69:     domain: 'C',
70:     facet: 2
71:   },
72:   {
73:     id: '5e8550d7-b8ef-4905-950a-f81d735d39e2',
74:     text: '易伤感',
75:     keyed: 'plus',
76:     domain: 'N',
77:     facet: 3
78:   },
79:   {
80:     id: '8af754f2-68e9-48f3-8c5d-2e6633d4472c',
81:     text: '负责',
82:     keyed: 'plus',
83:     domain: 'E',
84:     facet: 3
85:   },
86:   {
87:     id: '0727def6-3d18-4221-bf38-86b58f9f3eed',
88:     text: '自我陶醉',
89:     keyed: 'plus',
90:     domain: 'O',
91:     facet: 3
92:   },
93:   {
94:     id: 'ccf3a5c8-fb50-4bd4-8e7a-22af3d657279',
95:     text: '乐于助人',
96:     keyed: 'plus',
97:     domain: 'A',
98:     facet: 3
99:   },
100:   {
101:     id: '73d84e5d-cbf5-47f0-b8cb-4d2159a52e32',
102:     text: '遵守诺言',
103:     keyed: 'plus',
104:     domain: 'C',
105:     facet: 3
106:   },
107:   {
108:     id: 'b2d9ef74-73f5-4ea8-b00c-7aaca15937df',
109:     text: '善察言观色',
110:     keyed: 'plus',
111:     domain: 'N',
112:     facet: 4
113:   },
114:   {
115:     id: '48a761ef-438e-409b-ae59-ea2ce8f84414',
116:     text: '日理万机',
117:     keyed: 'plus',
118:     domain: 'E',
119:     facet: 4
120:   },
121:   {
122:     id: 'cae55842-8957-4e3b-83b3-ceff98fb9dcf',
123:     text: '喜欢多样化，不喜欢千篇一律',
124:     keyed: 'plus',
125:     domain: 'O',
126:     facet: 4
127:   },
128:   {
129:     id: 'e2028ad3-b128-4f76-be57-398bfe2aff22',
130:     text: '爱干架',
131:     keyed: 'minus',
132:     domain: 'A',
133:     facet: 4
134:   },
135:   {
136:     id: 'b7fc949b-02b6-4cb9-a3e2-dbb3d824b55f',
137:     text: '工作努力',
138:     keyed: 'plus',
139:     domain: 'C',
140:     facet: 4
141:   },
142:   {
143:     id: '481efd08-c810-43b1-a952-f8ac9052f96b',
144:     text: '狂欢作乐',
145:     keyed: 'plus',
146:     domain: 'N',
147:     facet: 5
148:   },
149:   {
150:     id: '987efee2-899f-4a65-b9b5-1589ef0460d7',
151:     text: '喜爱刺激',
152:     keyed: 'plus',
153:     domain: 'E',
154:     facet: 5
155:   },
156:   {
157:     id: 'e1e804c7-4a1d-498f-8610-f95147af9d1d',
158:     text: '喜爱挑战',
159:     keyed: 'plus',
160:     domain: 'O',
161:     facet: 5
162:   },
163:   {
164:     id: '71029381-3908-4c68-91e1-e41fb45542a2',
165:     text: '自信',
166:     keyed: 'minus',
167:     domain: 'A',
168:     facet: 5
169:   },
170:   {
171:     id: 'f6076eea-56ae-4b46-97f1-5f94a7676c96',
172:     text: '时刻有准备',
173:     keyed: 'plus',
174:     domain: 'C',
175:     facet: 5
176:   },
177:   {
178:     id: '2f519935-92e8-48ad-9746-4a0f8b38466a',
179:     text: '易惊慌失措',
180:     keyed: 'plus',
181:     domain: 'N',
182:     facet: 6
183:   },
184:   {
185:     id: '899c3f66-51d0-46ea-963a-6fc36d3b3cb9',
186:     text: '流露出欢乐',
187:     keyed: 'plus',
188:     domain: 'E',
189:     facet: 6
190:   },
191:   {
192:     id: '79186f48-e7fa-4df4-b74b-b0627ee244e1',
193:     text: '倾向于投票给自由派的政治候选人',
194:     keyed: 'plus',
195:     domain: 'O',
196:     facet: 6
197:   },
198:   {
199:     id: 'fd50e1ca-d9e0-4037-a7a1-a191d4db2d96',
200:     text: '同情无家可归之人',
201:     keyed: 'plus',
202:     domain: 'A',
203:     facet: 6
204:   },
205:   {
206:     id: 'bd9eec0a-b68b-472c-8803-7db29c308cdb',
207:     text: '不假思索地做事情',
208:     keyed: 'minus',
209:     domain: 'C',
210:     facet: 6
211:   },
212:   {
213:     id: '7f92ab2c-265c-4b84-8c74-09f9bb9d41a7',
214:     text: '作最坏的打算',
215:     keyed: 'plus',
216:     domain: 'N',
217:     facet: 1
218:   },
219:   {
220:     id: 'af55f014-788c-4b6e-92c4-b2b59dc8a28d',
221:     text: '感觉周围的人很好',
222:     keyed: 'plus',
223:     domain: 'E',
224:     facet: 1
225:   },
226:   {
227:     id: '08ff6dca-02a5-4aeb-aaa4-2ecf2526f143',
228:     text: '享受疯狂的幻想飞行',
229:     keyed: 'plus',
230:     domain: 'O',
231:     facet: 1
232:   },
233:   {
234:     id: '6f66cdc0-9044-457b-b40d-501ecae15ee7',
235:     text: '相信别人有好的意图',
236:     keyed: 'plus',
237:     domain: 'A',
238:     facet: 1
239:   },
240:   {
241:     id: 'f110fc66-2e9e-413c-920b-19f05e63d7ac',
242:     text: '擅长我的工作',
243:     keyed: 'plus',
244:     domain: 'C',
245:     facet: 1
246:   },
247:   {
248:     id: '7dab2a37-8635-4fc7-86b7-0abf13c183c9',
249:     text: '很容易生气',
250:     keyed: 'plus',
251:     domain: 'N',
252:     facet: 2
253:   },
254:   {
255:     id: '28ab59a0-e7cd-4fce-94e3-bba2ecc023b6',
256:     text: '在聚会上会和很多不同的人交谈',
257:     keyed: 'plus',
258:     domain: 'E',
259:     facet: 2
260:   },
261:   {
262:     id: 'b5919f2f-cded-4745-a9ce-c02703cee807',
263:     text: '从别人可能不会注意到的事物中看到美',
264:     keyed: 'plus',
265:     domain: 'O',
266:     facet: 2
267:   },
268:   {
269:     id: '5a5fa975-d024-4ac8-8845-2823f957c21b',
270:     text: '为了成功不择手段',
271:     keyed: 'minus',
272:     domain: 'A',
273:     facet: 2
274:   },
275:   {
276:     id: 'adf33f9f-45bd-43e3-af25-4c491176d97f',
277:     text: '健忘',
278:     keyed: 'minus',
279:     domain: 'C',
280:     facet: 2
281:   },
282:   {
283:     id: 'f0a14e16-d726-47e9-a2c1-647fd3d7d52e',
284:     text: '不喜欢自己',
285:     keyed: 'plus',
286:     domain: 'N',
287:     facet: 3
288:   },
289:   {
290:     id: '0b38e3d3-c15c-454c-b034-f4eb7ae1580a',
291:     text: '试着去领导别人',
292:     keyed: 'plus',
293:     domain: 'E',
294:     facet: 3
295:   },
296:   {
297:     id: '5631b856-ff34-4f76-a0cd-edc7104c3bfa',
298:     text: '感受别人的情绪',
299:     keyed: 'plus',
300:     domain: 'O',
301:     facet: 3
302:   },
303:   {
304:     id: 'ada867af-4db1-4e3d-a604-2b695c1806e5',
305:     text: '关心他人',
306:     keyed: 'plus',
307:     domain: 'A',
308:     facet: 3
309:   },
310:   {
311:     id: 'c55e3958-00c4-4fc3-9118-47d8f31bfde1',
312:     text: '诚实',
313:     keyed: 'plus',
314:     domain: 'C',
315:     facet: 3
316:   },
317:   {
318:     id: 'acd8fadc-5399-4a67-b5ff-9d1ada049c01',
319:     text: '害怕引起别人的注意',
320:     keyed: 'plus',
321:     domain: 'N',
322:     facet: 4
323:   },
324:   {
325:     id: 'd07b6c67-0d02-4948-a997-bb84ac234cd8',
326:     text: '总是忙个不停',
327:     keyed: 'plus',
328:     domain: 'E',
329:     facet: 4
330:   },
331:   {
332:     id: '33b81fd0-7e32-4cd8-a13a-d5f5f754f998',
333:     text: '喜欢坚持我知道的事情',
334:     keyed: 'minus',
335:     domain: 'O',
336:     facet: 4
337:   },
338:   {
339:     id: 'd9a9a180-29c9-4ec5-8621-2256d411def7',
340:     text: '对人们大喊大叫',
341:     keyed: 'minus',
342:     domain: 'A',
343:     facet: 4
344:   },
345:   {
346:     id: 'f12c3d9d-1d12-4aa6-ad2e-009cd0651cbb',
347:     text: '期望做的更多',
348:     keyed: 'plus',
349:     domain: 'C',
350:     facet: 4
351:   },
352:   {
353:     id: '9891b7ba-a494-4307-aafe-301d8db506c6',
354:     text: '很少放纵',
355:     keyed: 'minus',
356:     domain: 'N',
357:     facet: 5
358:   },
359:   {
360:     id: 'f1675af6-88bf-4376-a946-0281e762b39c',
361:     text: '寻求冒险',
362:     keyed: 'plus',
363:     domain: 'E',
364:     facet: 5
365:   },
366:   {
367:     id: '95a3f20c-f933-4d19-a2c1-a7dbdf63c562',
368:     text: '避免进行哲学讨论',
369:     keyed: 'minus',
370:     domain: 'O',
371:     facet: 5
372:   },
373:   {
374:     id: '7df44711-4cd4-4b05-8830-73fcc3ebdab5',
375:     text: '自我感觉良好',
376:     keyed: 'minus',
377:     domain: 'A',
378:     facet: 5
379:   },
380:   {
381:     id: '9d3cb5c7-955c-43a4-b6c7-b07ed01dcbd9',
382:     text: '执行我的计划',
383:     keyed: 'plus',
384:     domain: 'C',
385:     facet: 5
386:   },
387:   {
388:     id: '13c58810-3864-42ba-aa87-d4166f858756',
389:     text: '被各种事情淹没',
390:     keyed: 'plus',
391:     domain: 'N',
392:     facet: 6
393:   },
394:   {
395:     id: '961376e0-16a1-4c14-b059-789e63d11b63',
396:     text: '玩得很开心',
397:     keyed: 'plus',
398:     domain: 'E',
399:     facet: 6
400:   },
401:   {
402:     id: 'f08e1b27-3673-4898-9cae-896482d0d9f9',
403:     text: '相信没有绝对的对与错',
404:     keyed: 'plus',
405:     domain: 'O',
406:     facet: 6
407:   },
408:   {
409:     id: 'c2038c12-7a37-47a8-9983-831bd6692aab',
410:     text: '同情那些比我糟糕的人',
411:     keyed: 'plus',
412:     domain: 'A',
413:     facet: 6
414:   },
415:   {
416:     id: '956f3e17-ff17-4af5-a52f-9222b8968106',
417:     text: '鲁莽行事',
418:     keyed: 'minus',
419:     domain: 'C',
420:     facet: 6
421:   },
422:   {
423:     id: '4d81238b-5407-47d4-88e5-dc0e38aa14f5',
424:     text: '害怕很多事情',
425:     keyed: 'plus',
426:     domain: 'N',
427:     facet: 1
428:   },
429:   {
430:     id: '9f9166f0-fa94-4c14-a91d-3eecd8395794',
431:     text: '避免与他人接触',
432:     keyed: 'minus',
433:     domain: 'E',
434:     facet: 1
435:   },
436:   {
437:     id: '23a1034f-fab7-4887-a66e-5ef4eaafb25e',
438:     text: '喜欢做白日梦',
439:     keyed: 'plus',
440:     domain: 'O',
441:     facet: 1
442:   },
443:   {
444:     id: 'c63e6121-c3ed-40cc-abc2-c1e6ea1e0858',
445:     text: '相信别人所说的',
446:     keyed: 'plus',
447:     domain: 'A',
448:     facet: 1
449:   },
450:   {
451:     id: '02ee1930-36a7-4caa-b10c-c93efb682a44',
452:     text: '顺利处理任务',
453:     keyed: 'plus',
454:     domain: 'C',
455:     facet: 1
456:   },
457:   {
458:     id: 'da8e6ed1-2296-4c58-8fdb-66f2f591989b',
459:     text: '开始发脾气',
460:     keyed: 'plus',
461:     domain: 'N',
462:     facet: 2
463:   },
464:   {
465:     id: '03c10b30-b88f-4c63-8acc-71251ca24615',
466:     text: '喜欢独自一人',
467:     keyed: 'minus',
468:     domain: 'E',
469:     facet: 2
470:   },
471:   {
472:     id: '751a04bc-5adf-485a-8ea4-4308406ae85b',
473:     text: '不喜欢诗歌',
474:     keyed: 'minus',
475:     domain: 'O',
476:     facet: 2
477:   },
478:   {
479:     id: '982e83c2-d34e-48da-9c71-78494ab05c85',
480:     text: '利用他人',
481:     keyed: 'minus',
482:     domain: 'A',
483:     facet: 2
484:   },
485:   {
486:     id: 'f4891687-0ff0-47af-a4f6-d1202c8f6676',
487:     text: '我的房间一团糟',
488:     keyed: 'minus',
489:     domain: 'C',
490:     facet: 2
491:   },
492:   {
493:     id: '743d8973-1de1-4485-91b4-8a5cf63e7d44',
494:     text: '我经常情绪低落',
495:     keyed: 'plus',
496:     domain: 'N',
497:     facet: 3
498:   },
499:   {
500:     id: '2452f034-8273-4f71-9122-a40f5ead31ba',
501:     text: '掌控一切',
502:     keyed: 'plus',
503:     domain: 'E',
504:     facet: 3
505:   },
506:   {
507:     id: '2a300001-6e05-4c79-b8b5-2ccae4c3d463',
508:     text: '很少注意到我的情绪反应',
509:     keyed: 'minus',
510:     domain: 'O',
511:     facet: 3
512:   },
513:   {
514:     id: 'cd54bd76-ca9c-4030-b325-bb8d896bcb3f',
515:     text: '对别人漠不关心',
516:     keyed: 'minus',
517:     domain: 'A',
518:     facet: 3
519:   },
520:   {
521:     id: '4e6e3a34-176f-4e6e-8730-1341611f972b',
522:     text: '打破规则',
523:     keyed: 'minus',
524:     domain: 'C',
525:     facet: 3
526:   },
527:   {
528:     id: '20062533-a33d-4c1e-9cd9-bff868015b3f',
529:     text: '只有和朋友在一起才觉得舒服',
530:     keyed: 'plus',
531:     domain: 'N',
532:     facet: 4
533:   },
534:   {
535:     id: 'b2a077d5-1fe0-4b06-ab63-35455e001e54',
536:     text: '在业余时间做很多事',
537:     keyed: 'plus',
538:     domain: 'E',
539:     facet: 4
540:   },
541:   {
542:     id: '0d2e65ab-95d9-482f-beb4-3239a3a4944a',
543:     text: '比喜欢改变',
544:     keyed: 'minus',
545:     domain: 'O',
546:     facet: 4
547:   },
548:   {
549:     id: '0de0f900-cede-4538-9c00-5da4f830b028',
550:     text: '侮辱他人',
551:     keyed: 'minus',
552:     domain: 'A',
553:     facet: 4
554:   },
555:   {
556:     id: 'a9c97d6b-6721-4150-8d84-64ef3082f164',
557:     text: '完成足够的工作',
558:     keyed: 'minus',
559:     domain: 'C',
560:     facet: 4
561:   },
562:   {
563:     id: '9f2e7f90-0ca5-4ed0-9fe5-e060238a9b5e',
564:     text: '轻松抵制诱惑',
565:     keyed: 'minus',
566:     domain: 'N',
567:     facet: 5
568:   },
569:   {
570:     id: '7dd6cf2d-5c14-48c2-8ae5-633a7a596c71',
571:     text: '做事不计后果',
572:     keyed: 'plus',
573:     domain: 'E',
574:     facet: 5
575:   },
576:   {
577:     id: 'fecc35f7-681e-4889-a404-4a973a3dfef0',
578:     text: '难以理解抽象的概念',
579:     keyed: 'minus',
580:     domain: 'O',
581:     facet: 5
582:   },
583:   {
584:     id: '1d686958-6fe7-432f-85e6-186b99e4e232',
585:     text: '对自己有很高的评价',
586:     keyed: 'minus',
587:     domain: 'A',
588:     facet: 5
589:   },
590:   {
591:     id: 'c7db0ed8-df7d-49bf-942f-59e46ef743c4',
592:     text: '浪费我的时间',
593:     keyed: 'minus',
594:     domain: 'C',
595:     facet: 5
596:   },
597:   {
598:     id: 'b7e0e393-9b21-4e0d-adf3-8f28fb5b9d87',
599:     text: '觉得我无法处理事情',
600:     keyed: 'plus',
601:     domain: 'N',
602:     facet: 6
603:   },
604:   {
605:     id: '79d956e8-1118-402a-a0e2-9380af18243e',
606:     text: '热爱生活',
607:     keyed: 'plus',
608:     domain: 'E',
609:     facet: 6
610:   },
611:   {
612:     id: '96ba77b2-1a44-4dfd-95f9-ae4d1f714460',
613:     text: '倾向于投票给保守派的政治候选人',
614:     keyed: 'minus',
615:     domain: 'O',
616:     facet: 6
617:   },
618:   {
619:     id: '77f54ab4-0fba-4efb-8700-066c7490eb87',
620:     text: '对他人的问题不感兴趣',
621:     keyed: 'minus',
622:     domain: 'A',
623:     facet: 6
624:   },
625:   {
626:     id: 'a354cf7c-8d11-46ac-acc5-da90d2048637',
627:     text: '做事急躁',
628:     keyed: 'minus',
629:     domain: 'C',
630:     facet: 6
631:   },
632:   {
633:     id: '43b03992-3f32-4ed1-a6f8-5d6d3e7ed246',
634:     text: '易感受到压力',
635:     keyed: 'plus',
636:     domain: 'N',
637:     facet: 1
638:   },
639:   {
640:     id: '41702602-08e4-4e2b-9a19-291d9efc581a',
641:     text: '与人保持距离',
642:     keyed: 'minus',
643:     domain: 'E',
644:     facet: 1
645:   },
646:   {
647:     id: '935a7413-abac-4f54-9169-d1fbd39da752',
648:     text: '喜欢沉思',
649:     keyed: 'plus',
650:     domain: 'O',
651:     facet: 1
652:   },
653:   {
654:     id: '432dbde8-8756-4ff0-80d5-f47018235139',
655:     text: '不相信他人',
656:     keyed: 'minus',
657:     domain: 'A',
658:     facet: 1
659:   },
660:   {
661:     id: '5727c93f-317b-4af1-a686-77fc9fbc5033',
662:     text: '知道如何把事情做好',
663:     keyed: 'plus',
664:     domain: 'C',
665:     facet: 1
666:   },
667:   {
668:     id: 'd32bd062-4eb2-401b-99b2-e7afea39ca9b',
669:     text: '不轻易生气',
670:     keyed: 'minus',
671:     domain: 'N',
672:     facet: 2
673:   },
674:   {
675:     id: '9a47184f-6046-4e68-a61b-3d9b357b86ea',
676:     text: '不随波逐流',
677:     keyed: 'minus',
678:     domain: 'E',
679:     facet: 2
680:   },
681:   {
682:     id: '87c5b27e-59a8-4c48-8ba8-f5413d735693',
683:     text: '不喜欢去艺术博物馆',
684:     keyed: 'minus',
685:     domain: 'O',
686:     facet: 2
687:   },
688:   {
689:     id: '11b20adb-abed-4363-894c-3dd823ae0540',
690:     text: '阻碍别人的计划',
691:     keyed: 'minus',
692:     domain: 'A',
693:     facet: 2
694:   },
695:   {
696:     id: '50418d86-712c-45d9-adc4-ea0231c93cf5',
697:     text: '忘记我的随身物品',
698:     keyed: 'minus',
699:     domain: 'C',
700:     facet: 2
701:   },
702:   {
703:     id: 'f40e421f-6c24-4be2-bd9f-28d33358d8c6',
704:     text: '感觉自己挺好',
705:     keyed: 'minus',
706:     domain: 'N',
707:     facet: 3
708:   },
709:   {
710:     id: '8791f37b-686f-47c3-9db7-74c009951321',
711:     text: '等待他人带路',
712:     keyed: 'minus',
713:     domain: 'E',
714:     facet: 3
715:   },
716:   {
717:     id: '4fd25155-9cc2-4cd6-8852-3e0ca2d5e95d',
718:     text: '不理解情绪化的人',
719:     keyed: 'minus',
720:     domain: 'O',
721:     facet: 3
722:   },
723:   {
724:     id: 'b68af20d-24f9-4c27-85cc-fe0858994888',
725:     text: '不为别人浪费时间',
726:     keyed: 'minus',
727:     domain: 'A',
728:     facet: 3
729:   },
730:   {
731:     id: '54423933-0ebb-44a7-bdd9-2a9b100c70f2',
732:     text: '不守信',
733:     keyed: 'minus',
734:     domain: 'C',
735:     facet: 3
736:   },
737:   {
738:     id: '7317848c-3e1b-422f-bb16-02efc504f677',
739:     text: '没有社交困扰',
740:     keyed: 'minus',
741:     domain: 'N',
742:     facet: 4
743:   },
744:   {
745:     id: '7d93e1ca-46e8-4a30-9623-42a80c9b420c',
746:     text: '喜欢放松',
747:     keyed: 'minus',
748:     domain: 'E',
749:     facet: 4
750:   },
751:   {
752:     id: 'a7f43928-8982-4ed5-8656-7a80346fe979',
753:     text: '古板守旧',
754:     keyed: 'minus',
755:     domain: 'O',
756:     facet: 4
757:   },
758:   {
759:     id: '17910a55-a64a-4ed0-8b46-293e2fa2fe03',
760:     text: '以牙还牙',
761:     keyed: 'minus',
762:     domain: 'A',
763:     facet: 4
764:   },
765:   {
766:     id: '3890bb43-2695-4b8d-b289-ee10d11cc884',
767:     text: '花很少时间和精力在工作上',
768:     keyed: 'minus',
769:     domain: 'C',
770:     facet: 4
771:   },
772:   {
773:     id: '49a85680-53aa-4208-86b5-dccc7a6f8e37',
774:     text: '能够控制住我的冲动',
775:     keyed: 'minus',
776:     domain: 'N',
777:     facet: 5
778:   },
779:   {
780:     id: '10f90fa9-649c-4631-ac4c-3dd3f751597d',
781:     text: '表现得疯狂',
782:     keyed: 'plus',
783:     domain: 'E',
784:     facet: 5
785:   },
786:   {
787:     id: 'b86de003-c3c4-4cc8-9385-5ac8a0142c34',
788:     text: '不喜欢讨论理论',
789:     keyed: 'minus',
790:     domain: 'O',
791:     facet: 5
792:   },
793:   {
794:     id: '80c1d149-7050-481a-9953-aefb441642e7',
795:     text: '有良好的道德感',
796:     keyed: 'minus',
797:     domain: 'A',
798:     facet: 5
799:   }
"""

raw_text_2 = """
800:   {
801:     id: '51403620-968c-42fa-a772-65ba5ad8396f',
802:     text: '很难开始一件事情',
803:     keyed: 'minus',
804:     domain: 'C',
805:     facet: 5
806:   },
807:   {
808:     id: '88a3c2fe-3aa4-4f46-9322-da656332268a',
809:     text: '在压力下保持冷静',
810:     keyed: 'minus',
811:     domain: 'N',
812:     facet: 6
813:   },
814:   {
815:     id: 'e7b31bdc-5f6b-40ec-ba91-f5919b0f170e',
816:     text: '对生活充满希望',
817:     keyed: 'plus',
818:     domain: 'E',
819:     facet: 6
820:   },
821:   {
822:     id: '580b08d1-3c94-46e9-9d07-d6d80c698127',
823:     text: '相信我们应该眼里打击犯罪',
824:     keyed: 'minus',
825:     domain: 'O',
826:     facet: 6
827:   },
828:   {
829:     id: '48bee420-60c0-45cd-be43-3893dbc1969a',
830:     text: '忽视那些需要帮助的人',
831:     keyed: 'minus',
832:     domain: 'A',
833:     facet: 6
834:   },
835:   {
836:     id: 'ea3327ea-3529-4be4-8e2d-2174731ae4d7',
837:     text: '做事果断干脆',
838:     keyed: 'minus',
839:     domain: 'C',
840:     facet: 6
841:   }
842: ]
"""

# Strip out the line numbers
def clean_text(t):
    return re.sub(r'^\d+:\s', '', t, flags=re.MULTILINE)

full_js_array_str = clean_text(raw_text_1) + ",\n" + clean_text(raw_text_2).replace("800:   {", "  {")

# Parse this JS array string into Python array.
# The JS string is valid JS but Python JSON module needs some tweaks (single quotes to double quotes, no trailing commas, keys without quotes).
# Since it's easier, we will just use a regex approach to extract properties since it's very uniform.

questions = []
pattern = r"{\s*id:\s*'[^']+',\s*text:\s*'([^']+)',\s*keyed:\s*'([^']+)',\s*domain:\s*'([^']+)',\s*facet:\s*\d+\s*}"
matches = re.finditer(pattern, full_js_array_str)

for match in matches:
    text, keyed, domain = match.groups()
    
    dimension = ''
    valPlus = ''
    valMinus = ''
    
    if domain == 'E':
        dimension = 'E-I'
        valPlus = 'E'
        valMinus = 'I'
    elif domain == 'O':
        dimension = 'S-N'
        valPlus = 'N'
        valMinus = 'S'
    elif domain == 'A':
        dimension = 'T-F'
        valPlus = 'F'
        valMinus = 'T'
    elif domain == 'C':
        dimension = 'J-P'
        valPlus = 'J'
        valMinus = 'P'
    elif domain == 'N':
        dimension = 'T-A'
        valPlus = 'T'
        valMinus = 'A'

    opt1Value = valPlus if keyed == 'plus' else valMinus
    opt2Value = valMinus if keyed == 'plus' else valPlus
    
    questions.append({
        "dimension": dimension,
        "text": text,
        "options": [
            { "text": "符合", "value": opt1Value },
            { "text": "不符合", "value": opt2Value }
        ]
    })

resultsMap = {
  "INTJ": { "title": "建筑师 (独立与逻辑的结合)", "traits": ["深思熟虑", "战略眼光", "高度自律", "理性客观", "不随波逐流"] },
  "INTP": { "title": "逻辑学家 (抽象与随性的结合)", "traits": ["热爱理论", "思维发散", "随性自由", "探索真理", "随遇而安"] },
  "ENTJ": { "title": "指挥官 (外向与计划的结合)", "traits": ["果断坚决", "效率至上", "掌控全局", "目标导向", "执行力强"] },
  "ENTP": { "title": "辩论家 (外向与多变的结合)", "traits": ["思维敏捷", "充满好奇", "灵活应变", "创新突破", "喜爱挑战"] },
  "INFJ": { "title": "提倡者 (同理与计划的结合)", "traits": ["深刻共情", "洞察力强", "坚定信念", "追求意义", "关怀他人"] },
  "INFP": { "title": "调停者 (同理与随性的结合)", "traits": ["内心丰富", "同理心强", "忠于价值观", "诗意浪漫", "温柔随和"] },
  "ENFJ": { "title": "主人公 (社交与共情的结合)", "traits": ["充满魅力", "激励他人", "善解人意", "热心助人", "极具感染力"] },
  "ENFP": { "title": "竞选者 (热情与想象的结合)", "traits": ["热情洋溢", "自由灵魂", "灵感迸发", "善于交际", "追求多样化"] },
  "ISTJ": { "title": "物流师 (务实与计划的结合)", "traits": ["务实可靠", "注重细节", "恪守规则", "责任感强", "井然有序"] },
  "ISFJ": { "title": "守卫者 (务实与同理的结合)", "traits": ["温暖体贴", "默默奉献", "极具耐心", "记忆力强", "忠诚可靠"] },
  "ESTJ": { "title": "总经理 (外向与秩序的结合)", "traits": ["秩序维护者", "执行力强", "实事求是", "传统坚守", "直言不讳"] },
  "ESFJ": { "title": "执政官 (社交与秩序的结合)", "traits": ["热情好客", "关注他人需求", "重视和谐", "极具社交天赋", "尽职尽责"] },
  "ISTP": { "title": "鉴赏家 (实干与随性的结合)", "traits": ["动手能力强", "冷静观察", "随遇而安", "注重实效", "临危不乱"] },
  "ISFP": { "title": "探险家 (随性与同理的结合)", "traits": ["活在当下", "温和内敛", "灵活多变", "审美敏锐", "享受自由"] },
  "ESTP": { "title": "企业家 (外向与实干的结合)", "traits": ["冒险精神", "行动派", "适应力强", "享受生活", "直率坦诚"] },
  "ESFP": { "title": "表演者 (热情与活力的结合)", "traits": ["充满活力", "乐于分享", "平易近人", "极具感染力", "随性乐观"] }
}

outContent = f"// 自动提取并转换的大五人格题库 ({len(questions)}题)\nconst questions = {json.dumps(questions, ensure_ascii=False, indent=2)};\n\n// 精简版 16型人格映射\nconst resultsMap = {json.dumps(resultsMap, ensure_ascii=False, indent=2)};\n"

with open("/Users/yinxinghao/Desktop/性格测试/data.js", "w", encoding="utf-8") as f:
    f.write(outContent)

print(f"Successfully wrote {len(questions)} questions to data.js")
