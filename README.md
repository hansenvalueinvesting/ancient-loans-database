# The Ancient Loans Database (ALD)

A systematic, standardized record of every documented loan in the ancient world, for scholars to search, compare and analyze ancient credit. Each row is one loan, with its date, place, amount, currency, parties, interest, term, source, and the original text with an English translation. Created and maintained by Hansen Zheng.

Data: `ald.csv` (one row per loan). Field definitions: `reference/codebook.md`. Viewer: `docs/` (GitHub Pages).

## Change log

**2026-12-31 (Cicero's debt to Caesar: 1,945 -> 1,946 rows)**
- Added `ALD-Cic.Att.5.1.2-1` (Hansen, for the Pricing Infamia paper: "the loan i can cite from my ALD if you can add the loan to it"): Cicero's debt of 800,000 sesterces to Caesar, from Cic. Att. 5.1.2, 5.4.3, 5.5.2, 5.6.2, 7.3.11 and 7.8.5. Date, place, term and interest are left empty (not stated). The notes record that the letters call it a debt (nomen, χρεωφειλέτην), not a loan, that the 800,000 is named with Oppius and its identification with the debt to Caesar is the editors' reading, and that no security or repayment is stated.
- `need_review.md`: the two entries for this debt (Cic. Att. 5.1.2 and 7.3.11, "Debt not called a loan; the borrowing from Caelius is only planned") removed, since the debt is now entered. The planned borrowing from Caelius is not entered.
- Text copied from the Perseus edition (Purser); the six passage links opened and checked (HTTP 200). Translations of 5.4.3, 5.5.2, 5.6.2 and 7.8.5 are new; 7.8.5 has a corrupt phrase (†i†), marked in the translation.

**2026-12-25 (site redesigned)**
- Site (Hansen: "i want to change the design of the ancient loans database a bit. still keeping it professional, but also changing the way that things are laid out"; after the mock-ups: "great, i am happy with this design. make it happen"): three pages under one top bar, Overview, Ledger and Coverage, with the number of loans in the database beside the name. One typeface (Gentium Book Plus), black on white, tables ruled like a printed book; the look is in the new `docs/style.css`.
- Overview (`index.html`): filters at the left (search, years, Location and Currency as checklists sorted by number of loans, unknown last; Currency is a new filter), a note under them opening the working definition; map and Loans Over Time side by side, then the table. Every visual says how many loans it shows (Hansen: "we should always indicate how many loans are in each visual"): "364 of 490 loans", "126 loans missing location.", "76 loans missing date.".
- Ledger (`ledger.html`, new): filters in one row, the table, and the selected loan beside it with a "See details" button.
- Coverage (`coverage.html`, new): the texts of `coverage_log.md` as a table with search, author and language filters.
- Loan page: a one-sentence summary written from the fields, the fields as a list, the place on a map, and the original text beside its translation line by line. Where the notes say which lines hold the loan (48 loans), only those lines are shown (Hansen: "only show the lines for the loan, and remove the rest"); for the 50 loans whose text and translation are not divided into the same lines, the two are shown whole, side by side.
- Top menu: a GitHub icon (no text) to the right of Coverage, linking to the repository (Hansen: "to the right of coverage, add a little github icon (no text)").
- Fix (Hansen, from a screenshot: "seems to have issues"): in the full Currency list, names too long for one line ran into the line below; they now wrap onto a second line.
- Top bar: the logo (the tab icon, `docs/favicon.png`) in the top left corner, before the name (Hansen: "add the logo to the title, in the top left corner. its the same as tab icon").
- No change to `ald.csv`. Checked in a browser at desktop and phone width: all four pages load without errors; counts match the data (490 loans, 364 on the map, 414 dated, 54 locations, 32 currencies, 720 texts).

**2026-12-28 (Roman tablets: 1,943 -> 1,945 rows)**
- Hansen: "finish the tablets now". Sources with open texts: the Epigraphic Database Heidelberg (EDH, CC BY-SA 4.0; searched by loan vocabulary and by findspot, 152 documents read in full by helper agents) and Roman Inscriptions of Britain online (CC BY 4.0; the 183 Bloomberg stylus tablets of London, of which the 17 with money or debt wording were read).
- The Sulpicii tablets of Puteoli and the Iucundus tablets of Pompeii were already in the database from the earlier pass (`TPSulp.` rows), so every loan the readers found there was a duplicate and none was entered twice.
- New rows (2): `ALD-Tab.Lond.Bloomberg.55-1` (Atticus acknowledges money received from Narcissus, with interest, London, AD 65-80) and `ALD-AE.1951.162-1` (earrings pawned with Faustilla for 2 denarii, wall graffito at Pompeii).
- `need_review.md`: 11 entries (London loan note of AD 158 naming no party; second Faustilla pawn note, mostly restored; Vindonissa stipulation for principal and interest; Carlisle debt note of AD 83; Munigua letter of Titus; six Bloomberg tablets).
- Not available as open text: the Herculaneum tablets (EDH holds only a few, none a loan) and the Dacian tablets of Alburnus Maior (not in EDH). The EDCS site, which has them, did not answer.
- Links: the seven Roman Inscriptions of Britain pages open with their text. The six EDH record pages sit behind the site's browser check, which an automated test cannot pass; the records themselves were read through EDH's data service.

**2026-12-28 (terms: 29 more rows, due year not stated)**
- Where the text names the due month but not its year, the term is counted to the next occurrence of that month after the loan (Hansen, 28 Dec 2026: "yes"), and each such row says so in its notes (`Duration: ...`). Not filled where loan and due date fall in the same month.

**2026-12-28 (terms filled in: `duration (years)` for 187 rows)**
- The December expansion had left the term empty wherever the due date is given only to the month. 479 such rows were re-read by helper agents, which took the loan date and the due date from the text; the term was then calculated by one script for all rows, as the codebook says (days / 365.25; a range when a date is known only to the month).
- 187 rows now have a term. Left empty: rows where the text does not say which year the due month belongs to (46), where a month is lost or restored, where repayment is "at the harvest" or on demand, and a few where the two dates did not fit together.
- 14 of the new values chosen at random and checked against the text: all correct.

**2026-12-28 (second audit: dates against the catalogue; 150 rows re-read by agents)**
- Dates of 1,505 rows compared by script with the HGV catalogue. 124 lie outside the catalogue's range; all 124 looked at and all stand (loans recounted in a later receipt, petition or register, dated to the loan; or the text gives the date itself).
- 150 rows of the December expansion chosen at random and re-read against the text by six helper agents; every reported error checked. Three rows corrected: `ALD-BASP.61.171.3-1` (a borrower who stands only in a restoration removed), `ALD-P.Lond.6.1916-1` (borrower's name is only restored: field emptied), `ALD-P.Flor.1.28-1` (date AD 177 -> AD 177-179: the regnal year is restored).
- Found but not changed: in 14 of the 150 rows `duration (years)` is empty although the text gives both the loan date and the due date. About 350 rows of the expansion are likely to be in the same state.

**2026-12-28 (audit of the expanded database; 1,944 -> 1,943 rows)**
- Checks run on every row: unique IDs, order, date format and range, sum and unit agree, interest and term plausible, source line and link present, text and translation line counts, lender not the same as borrower, same loan in two texts (names compared loosely).
- `ALD-PSI.8.910-1` removed: the same loan as `ALD-P.Mich.5.332-1` (a second copy of the contract; the spelling of one name differed, so the exact-match test missed it). The Michigan row now names the copy.
- `ALD-SB.1.5664-1`: borrower corrected to "Heraclides the elder" (lender and borrower are two men of the same name).
- Nine rows whose text is crossed out on the papyrus (CPR 14 8, P.Kellis 1 40, P.Mil.Vogl. 2 68, P.Münch. 3 94, P.Tebt. 2 312, P.Tebt.Tait 49, P.Thomas 4, P.Ups.Frid. 3, P.Wisc. 2 54): the deletion marks had broken the lines of the text and left blank lines in the translation. Layout repaired; no wording changed.
- Ten rows of step 9 chosen at random and read against the Greek: no field errors.

**2026-12-27 (map coordinates for the new places; link test of the whole database)**
- `docs/app.js`: 35 places added to the map lookup (Hermopolis, Kerkeosiris, Heracleopolis, Pathyris, Ptolemais Euergetis, Soknopaiou Nesos, Mons Claudianus, Kellis, Acoris and others), coordinates from Pleiades, matched through the place links of the HGV record of each text. Nomes and the smaller villages without a Pleiades point stay off the map (277 loans).
- Place spellings unified in 16 rows (Coptos, Heraclea (Arsinoite nome), Tacona (Oxyrhynchite nome), Kellis, Hiera Nesos, Sinary, Phebichis).
- Every papyri.info link in `ald.csv` and `need_review.md` (2,058 texts) opened in a browser: all load and show the text.

**2026-12-27 (expansion step 9: all other papyrus series; 873 rows added)**
- Same method as steps 1-8. The remaining scout candidates in every other series on papyri.info (1,406 texts in about 230 series: PSI, SPP, P.Stras., P.Tebt., O.Claud., P.Ryl., P.Col., P.Köln, P.Flor., P.Hamb. and many smaller ones) read by helper agents, each report checked against the text by a second agent.
- Added 873 rows (1,071 -> 1,944). 539 entries to `need_review.md` (loan-like cases; loans naming neither party; 5 the checker did not accept as loans; 4 loans found only by the checker).
- Not entered twice (exact match of parties and sum): P.Mert. 2 91 and P.Col. 7 169 (= P.Cair.Isid. 74 and 76), P.Michael. 44 (= 43), P.Oslo 2 40 B (= 40 A), P.Vars. 10 cols. 2-3 (= col. 1).
- Scout candidates only: none of these series is listed in `coverage_log.md`. The scout finds about nine loan documents in ten, so a full reading of each series would still add some.

**2026-12-27 (expansion steps 7-8: BGU, SB, CPR, P.Lond.; 432 rows added)**
- Same method as steps 1-6 (reader agent, second agent checking every field against the text, original text copied by script, every link tested). Scout candidates only, not the whole series, so none of these is listed in `coverage_log.md`.
- Added 432 rows (639 -> 1,071): BGU 197 (282 candidates read), SB 177 (285), CPR 24 (66), P.Lond. 34 (85). 218 entries to `need_review.md` (loan-like cases, and loans where neither party is named).
- Not entered twice: the same loan in two texts (BGU 2 472 col. 2, BGU 4 1055, BGU 4 1145 verso, BGU 14 2393 = BGU 6 1277, CPR 15 10 A = CPR 15 9). Only exact matches of parties and sum were looked for.
- BGU 2 362 (temple accounts, Ptolemais Euergetis): a loan by the temple of Jupiter Capitolinus to an Ammonius, found by the checker, has no sum and was not entered.

**2026-12-27 (expansion steps 1-6: Ptolemaic registers, Karanis seed receipts, four archives; 149 rows added)**
- Hansen, on the proposed order of work: "Do them all". Read by helper agents against the working definition, every report checked against the text by a second agent, differences settled by Claude; original text copied by script from the edition; every link tested (opens, shows the text).
- Added 149 rows (490 -> 639):
  - P.Tebt. 3 815 (abstracts of contracts, Tebtunis, 223-222 BC): 8 rows; 3 passages to `need_review.md`.
  - CPR 18 (register of contracts, Theogonis, 232-231 BC; all 36 texts read): 3 rows (7, 14, 16); 4 to `need_review.md`.
  - P.Kar.Goodsp. (state seed-loan receipts, Karanis, AD 158-159; all 90 read): 56 rows (the receipts with the verb "I have received" preserved; the quantity of seed is usually not stated, so volume is empty); 35 to `need_review.md` (no receipt verb preserved).
  - P.Dion. (archive of Dionysius son of Cephalas, Acoris, 116-104 BC; all 44 read): 18 rows; 5 to `need_review.md`. P.Dion. 30 and 31 are the repayments of the loans of P.Dion. 24 and 25 (not entered twice); P.Dion. 20 may be the same loan as P.Dion. 19 (to `need_review.md`).
  - P.Grenf. 1-2 and P.Adl. (Greek) (Pathyris archives and other texts; all 150 read): 21 rows; 9 to `need_review.md`.
  - P.Cair.Zen. (Zenon archive; 32 scout candidates read, not the whole series): 35 rows, many of them entries in accounts with one party or no place; 33 to `need_review.md` (incl. entries naming neither party).
  - P.Cair.Masp. (Dioscorus archive; 22 scout candidates read): 8 rows; 12 to `need_review.md`.
- `coverage_log.md`: CPR 18, P.Kar.Goodsp., P.Dion., P.Grenf. 1-2 and P.Adl. added (read whole). P.Tebt. 3, P.Cair.Zen. and P.Cair.Masp. are not listed (only candidates read).
- New places have no map coordinates yet (Acoris, Pathyris, Hermopolis, Crocodilopolis (Pathyrite nome) and others): their loans count as missing location on the map.

**2026-12-25 (papyrus source links repaired after the papyri.info redesign)**
- Fix (Hansen: "once i click into source i cant actually see text"): papyri.info now sends the old links (`papyri.info/ddbdp/<series;volume;number>`) to "historical edition" pages, and 67 of the 325 linked documents showed no text there. Every papyrus link now goes to the current text, `https://papyri.info/current/<number>` (the document's file number in the papyri.info data): 311 links in `ald.csv`, 139 in `need_review.md`. Each of the 325 new pages was opened in a browser: all load and show the Greek text, under the expected citation. IDs and citations are unchanged.
- `coverage_log.md`: the 14 series links (`/browse/ddbdp/<series>`, now empty pages) changed to `/browse/editions/<series>`, or the series search page for single-volume series (P.Dura, P.Mich.Mchl., P.Pintaudi).

**2026-12-25 (P.Oxy. gap check: 6 rows added)**
- Check (Hansen: "close the gap first"): a scan of all papyri.info texts (HGV subject "Darlehen" or loan vocabulary in the text) listed 127 P.Oxy. candidates not in `ald.csv`. 57 were already in `need_review.md`, 1 was already covered by a row (P.Oxy. 48 3394, the same borrowing as 48 3393); the other 62 documents were read again in full against the working definition, each reported loan checked against the Greek.
- Added (6 rows, 5 documents): ALD-P.Oxy.14.1641-1 (80 drachmas, AD 68, habitation in place of interest), ALD-P.Oxy.33.2666-1 (city money of Oxyrhynchus lent to Achilleus, Bassus and Arsinoe; no sum), ALD-P.Oxy.46.3274-1 (debts of Didymus to moneylenders; no sum), ALD-P.Oxy.56.3874-1 and -2 (account entries "as a loan": 600 talents from Aphynchius, 20 talents to Ptoleminus), ALD-P.Oxy.85.5515-1 (139 artabas of wheat advanced by Athenaeus for the dues of Sinthonis). Dates and places not fixed by the text are left empty. 490 rows.
- `need_review.md`: 10 added (P.Oxy. 1 71 deposit, 2 267 dowry in loan form, 6 910 seed advance in a lease, 12 1588, 17 2111, 22 2342, 50 3562, 62 4336, 72 4895, 75 5062).
- Not loans, not listed: the other 46 documents (credit sales, deposits, sureties, advances with no repayment stated such as the estate accounts P.Oxy. 16 1912, 1913, 18 2195, bare mentions of lenders, fragments).

**2026-12-25 (dates that were not the loan's own removed)**
- Fix: date emptied in 9 literary rows that carried the year of the speech or letter although their own remark says the loan was made earlier (Hansen: "For places and dates, these should be accurate to the loan itself"; "I'd rather us leave things blank than put something inaccurate"): ALD-Apul.Apol.76-1 (was AD 158-159), ALD-Cic.Att.6.1.3-1 (50 BC), ALD-Cic.Att.10.11.2-1 (49 BC), ALD-Cic.Caecin.16-1 (69 BC), ALD-Cic.Flac.46-1, -46-2, -51-1, -56-1 (59 BC), ALD-Cic.Pis.86-1 (55 BC). The Date remark of each keeps the year of the speech or letter as the latest possible date.

**2026-12-25 (field audit of all 484 loans)**
- Check: every row's fields were read against its original text (Hansen: "I need every field in the database to be filled with accurate information. And it should be as complete as it possibly can"). 151 changes were proposed; the 49 below, in 46 rows, were confirmed against the text and entered. The rest wait for Hansen's decisions or rest on inference and were not entered.
- Fix (wrong values): ALD-P.Oxy.85.5520-1 volume 4 5/6 -> 4 1/6 (five solidi less four carats each, 20 in all); ALD-P.Oxy.4.729-1 date AD 138 -> AD 137 (the lease is dated 12 October 137; 138 is a later receipt); ALD-P.Oxy.44.3198-1 date AD 145-171 -> AD 145-169 (year 9 of Marcus Aurelius is 168/9); ALD-Dem.49.25-1 date 372 BC -> 372-371 BC (paid under Alcisthenes); ALD-Liv.23.21.5-1 date 215 BC -> 216 BC; ALD-CdE.85.377-1 place Tiktois -> Titkois, and its remark "Justinian" -> "Justin II"; ALD-P.Mich.5.332-1 duration 0.58-1.66 -> 0.58-1.65; ALD-P.Oxy.31.2586-1 duration 5.00 -> 4.95 (counted from the loan, not from the start of the apprenticeship); ALD-P.Yale.1.65-1 duration 2.50-2.58 -> empty (the text has monthly instalments of thirty-eight drachmas, not thirty instalments of eight; no end date is stated).
- Fill (place): ALD-Cic.Caecin.16-1 Rome; ALD-Cic.Flac.51-1 Apollonis; ALD-Cic.Flac.56-1 Tralles; ALD-Dem.20.11-1 Sparta; ALD-Dem.33.6-2 and ALD-Dem.33.7-1 Athens. Each has a Place remark citing the passage.
- Fill (date): ALD-Arist.Oec.2.2.20-2 387-386 BC (after the capture of Rhegium).
- Fill (duration): ALD-Dem.53.12-2 1.00; ALD-Dem.53.10-1 0.08 (thirty days); ALD-P.Mich.18.771-1 0.11-0.19; ALD-P.Oxy.72.4904-1 0.73-1.72; ALD-ZPE.197.205.1-1 0.00-0.82; ALD-TPSulp.63-1 0.00-1.00.
- Fill (interest): ALD-P.Oxy.63.4397-1 6 (half-hundredth interest, partly restored); ALD-P.Oxy.77.5109-1 41.15-107.53 (calculated: one third for a term of 0.31-0.81 years).
- Fill (volume, currency): ALD-Dem.53.10-1 26 mina (the ransom, 53.7); currency without a sum for ALD-Aeschin.1.100-1 (mina), ALD-Cic.Att.5.21.10-1 (talent), ALD-Cic.Leg.agr.2.83-1 (grain), ALD-Dem.19.169-1 (mina), ALD-Joseph.AJ.18.158-1 (silver); metal named by the text added for ALD-Dem.35.10-1 (drachma (silver)) and ALD-Dem.35.22-1 (mina (silver)).
- Fill (names): borrowers of ALD-P.Oxy.4.729-1 (Ammonius son of Apollonides; Ptollas son of Lucius, from ll. 35-36 of the full text); patronymics the text gives or implies through a full brother or sister: ALD-Plut.Reg.apophth.71.13-1, ALD-Plut.Sol.15.7-1, ALD-P.Oxy.2.241-1, ALD-P.Oxy.10.1269-1 to -5, ALD-P.Oxy.2.274-1 to -3, ALD-P.Oxy.75.5070-1, ALD-P.Oxy.77.5122-1; ALD-P.Mich.11.606-1 lender "freedman of Aurelius Posidonius"; ALD-P.Mich.11.605-1 third borrower "mother of Katoites" -> "[...] daughter of Katoites" (her name is partly lost, Katoites is her father).

**2026-12-25 (last three dead source links replaced)**
- Fix: ALD-Tac.Ann.6.17-1 and the need_review.md entry Tac. Ann. 2.34 now link to the chapter on the Perseus site (perseus.tufts.edu, the same Fisher 1906 text); ALD-Sid.Ep.4.24-1 links to book 4 of Sidonius' letters at The Latin Library (the letter is on that page; Scaife and the Perseus site do not carry Sidonius). All three tested. Every Scaife link in ald.csv and need_review.md now resolves.

**2026-12-25 (source links repaired)**
- Fix: the Scaife reader does not serve some edition numbers of the Perseus repository, so 42 source links were dead. Repointed to the edition Scaife serves, same passage, each tested: Cicero's letters (Fam., Att., QFr., ad Brut.: perseus-lat1), Livy (perseus-lat2), Augustine's letters (opp-lat2). ald.csv: 16 rows (ALD-Aug.Ep.61.1-1, ALD-Cic.Att.10.11.2-1, ALD-Cic.Att.11.11.2-1, ALD-Cic.Att.11.13.4-1, ALD-Cic.Att.11.13.4-2, ALD-Cic.Att.11.3.3-1, ALD-Cic.Att.16.15.5-1, ALD-Cic.Att.5.21.10-1, ALD-Cic.Att.6.1.3-1, ALD-Cic.Att.7.7.2-1, ALD-Cic.Att.8.6.4-1, ALD-Cic.Fam.1.7.6-1, ALD-Liv.23.21.5-1, ALD-Liv.31.13.2-1, ALD-Liv.32.2.2-1, ALD-Liv.6.20.6-1); need_review.md: the matching entries. Only the link changed; texts, translations and credit lines are as before.
- Still dead, no Scaife edition exists: ALD-Tac.Ann.6.17-1, ALD-Sid.Ep.4.24-1 and one need_review.md entry (Tac. Ann. 2.34). Left as they are.
- coverage_log.md: 34 links repaired the same way (28 to the edition Scaife serves; Tacitus Germania and Annales, Bede, Curtius, Sidonius Carmina and Epistulae to the Perseus source file on GitHub, as Scaife does not host them).

**2026-12-25 (coverage log: dates checked, Location added, sorted earliest first)**
- coverage_log.md: every Year checked against outside sources; 187 of the 688 literary dates changed (mostly narrowed from the author's working years to the work's own date: Demosthenes' private speeches, Isaeus, Lysias, Isocrates, Xenophon, Ausonius, Plautus, Nepos, Tertullian, Seneca, Plutarch's Moralia; the Historia Augusta lives moved to AD 395-425; Horace's collections given their years of writing), 60 could not be checked work by work and keep the author's working years. Document series and the Yale groups now carry the HGV date range of their texts. One text has no year ([Demad.]1, spurious, date unknown).
- New column Location after Language (Hansen): where the text was written or the speech delivered; blank where unknown or written in several places (213 rows).
- Sorted by year ascending (Hansen). No data change.

**2026-12-24 (coverage log as a table)**
- coverage_log.md rebuilt as one table (Hansen): Text (name + the abbreviation used in the database ids) | Year | Author | Language | Source Link; the same 720 entries as before, no headings, sorted by year from latest to earliest (a range by its midpoint). Year = when the text was written, a range where uncertain; left blank for the papyrus series and collections and for two speeches of unknown date (Andoc.4, [Demad.]1). No data change.

**2026-12-04 (Iucundus tablets)**
- Read in full: the wax tablets of Lucius Caecilius Iucundus, Pompeii (CIL 4 3340,1-155; EDCS texts via LIST, CC BY 4.0). Almost all are receipts for auction proceeds paid out by Iucundus to sellers, or receipts from the colony's slave for rents and dues he paid (fullery, pasture, market); none are loans.
- Added ALD-CIL.4.3340.154-1: Dicidia Margaris lends Poppaea Note 1,550 sesterces, secured by a fiduciary sale of two slaves (3340,154-155, AD 61, Pompeii). Pompeii added to the map.
- CIL 4 3340,151 (Iucundus pays the colony 2,520 sesterces in the name of Marcus Fabius Agathinus) first put in need_review.md, then removed: not a loan (Hansen, Dec 2026).

**2026-11-27 (duration fix)**
- Fix: duration (years) held the written term instead of a number in 5 Yale rows. Now ALD-P.Yale.1.60-1 0.00-0.90 and ALD-P.Yale.4.155-1 0.00-0.73 (loan day unknown within year 25 of Augustus). ALD-P.Dura.23-1 (until repayment), ALD-P.Yale.1.64-1 (60 days from notice) and ALD-ZPE.197.205.1-1 (document undated) are left blank because no number can be computed. The written term stays in the notes. Whole-year durations are now written with two decimals (1 -> 1.00) in ALD-P.Mich.10.585-1, 10.587-1, 12.635-1, ALD-P.Oxy.31.2586-1, 67.4596-1, 78.5169-1 and ALD-Tac.Ann.6.17-1.

**2026-11-27 (Yale collection: re-editions added)**
- Fix: the Yale pass had missed 54 Yale texts whose current edition is in another series (45 P.Dura texts in ChLA, 9 in Rom.Mil.Rec., 4 P.Yale texts in SB); all now read in full. No new rows (Dura Latin military rosters and fragments). To need_review.md: SB 12 11228 (= P.Yale 1 68), money and wheat lent with an antichretic lease that also pays off the capital. Not covered, no open text: P.Dura 54, 62; P.Yale 1 77, 78, 84 (re-editions without text); P.Yale Copt.

**2026-11-27 (Yale collection read in full)**
- Yale (Beinecke) papyri read in full from papyri.info: P.Yale 1-4 (111 texts with an edition), P.Dura (57), and 185 Yale papyri published in SB and journals (353 texts). P.Yale Copt. has no open text and was not read.
- 16 rows added (ALD-APF.60.201.3-1 to ALD-ZPE.197.205.1-1): P.Dura 17, 18, 20, 21, 22, 23 (loans on hypothec at Dura-Europos, Paliga and Ossa, incl. service or wine in place of interest), P.Yale 1 60, 63, 64, 65, 4 141, 4 155 (two drafts), APF 60 (2014) 201 no. 3, CdE 85 (2010) 377, ZPE 197 (2016) 205 no. 1.
- To need_review.md: 25 passages (loan wording or sums only in the editor's restorations, deposits, advance sales repaid in goods, debts of unstated origin, fragments).
- Map: Europos (Dura-Europos) and Phebichis added (Pleiades); Paliga, Ossa and Tiktois have no Pleiades coordinates; script version 2026-11-27b.

**2026-11-27 (Greek literature read in full: historians, Plutarch and the rest of Perseus)**
- Perseus canonical-greekLit read in full: Herodotus, Thucydides, Xenophon, Polybius, Diodorus, Dionysius of Halicarnassus, Appian, Cassius Dio, Arrian, Josephus, Procopius, Zonaras, Plutarch (Lives and Moralia), Diogenes Laertius, Athenaeus, Strabo, Pausanias, Aelius Aristides, Aelian (Varia Historia), Dio Chrysostom, Philostratus, Eusebius, Basil (letters), and selected works of Plato (Letters), Aristotle (Ath. Pol., Economics, Politics), Lucian, Julian, the New Testament (Acts, Philemon) and Aeneas Tacticus. Not read, as unable to report a specific real loan (Hansen): technical, medical and mathematical works, criticism and reference works, poetry and fiction, the other works of Plato, Aristotle, Lucian and Julian, Clement, Epictetus, Marcus Aurelius.
- 49 rows added (ALD-App.BC.5.24-1 to ALD-Xen.Hell.6.5.19-1, alphabetical; ids ALD-<author>.<work>.<section>-<n>): loans of states, kings and cities (Elis to Thebes, Clazomenae, Lampsacus, Syracuse, Sparta to the Thirty), Alexander's and Octavian's borrowing, the loans of Agrippa I (Josephus), Roman moneylenders to Asia, habitual lenders (Crassus, the two Catos, Germanus, Peisistratus), and private loans (Phocion and Callicles, Epaminondas, Aeschines the Socratic, Polemon). The same loan in several sources is one row (e.g. Phocion: four Plutarch passages).
- ALD-Dem.20.11-1 (the Thirty's 100 talents from Sparta): Xen. Hell. 2.4.28, Arist. Ath. Pol. 38.1 and 40.3, Aristid. Or. 13.166 and 54.116-118 added to its sources.
- To need_review.md: 48 passages (requested, planned or forced loans, debts of unstated origin, wills, credit purchases).
- Map: Pharsalus, Samaria, Ptolemais, Thebes, Sparta, Lampsacus, Clazomenae, Rhegium, Smyrna added (Pleiades); script version 2026-11-27.

**2026-11-24 (Greek literature read in full: the Attic orators)**
- Perseus canonical-greekLit, the Attic orators read in full (163 works: Aeschines, Andocides, Antiphon, Demades, Demosthenes and the Demosthenic corpus, Dinarchus, Hyperides, Isaeus, Isocrates, Lycurgus, Lysias). 63 rows added (ALD-Aeschin.1.100-1 to ALD-Lycurg.1.22-1; ids ALD-<author>.<speech>.<section>-<n>): maritime loans, bankers' loans (Pasion), loans on security, eranos loans, loans of states and sanctuaries; the same loan in several speeches entered once (Dem. 20.11 = Lys. 12.59 = Isoc. 7.68; Dem. 21.144 = Isoc. 15.232); aggregates of loans by one lender entered as one row. 418 rows.
- To need_review.md: 19 passages (Dem., [Dem.], Lys., Isae., Isoc., Aeschin., Hyp., Lycurg.).
- Map: Piraeus, Pella, Syracuse, Corinth, Sestos, Tenedos, Calauria added (Pleiades); script version 2026-11-24.

**2026-11-12 (Michigan collection reread in full; reread of P.Oxy. and Michigan done)**
- Task files P103-P140 read in full: P.Mich. 1-21, P.Cair.Mich. 1-3, P.Mich.Mchl., O.Mich. 1-4. New row: ALD-P.Mich.18.771-1 (1,300 copper drachmas lent between tax contractors, 195 BC). 355 rows.
- To need_review.md: P.Mich. 1 35, 1 56, 1 119, 3 200, 5 282dupl, 8 492, 8 521, 9 554, 15 755, 20 816.

**2026-11-12 (P.Oxy. reread in full: vols. 56-87; P.Oxy. done)**
- Task files P080-P102 read in full. New rows: ALD-P.Oxy.57.3908-1 (state seed loan; 57 3909 is a copy of the same order), P.Oxy.82.5327-1 (4 solidi supplied to Joseph, named in a petition). 354 rows.
- To need_review.md: P.Oxy. 58 3915, 59 3979, 63 4355, 66 4531, 67 4624, 78 5175, 86 5565.

**2026-11-12 (P.Oxy. reread in full: vols. 27-55)**
- Task files P049-P079 read in full. New rows: ALD-P.Oxy.42.3060-1 (8 drachmas borrowed, named in a letter), P.Oxy.48.3419-1 (loan of Dioscorus on pledges, no sum), P.Oxy.50.3574-1 (money lent on surety, named in a petition, no sum). 352 rows.
- To need_review.md: P.Oxy. 31 2600, 34 2725, 36 2783, 41 2996, 48 3417, 49 3508, 55 3805.

**2026-11-12 (P.Oxy. reread in full: vols. 1-26)**
- Every documentary text of P.Oxy. 1-26 not read in the first pass now read in full (task files P001-P048). New rows: ALD-P.Oxy.3.533-1 (wheat borrowed, named in a letter), P.Oxy.4.789-1 (wheat, named in a letter), P.Oxy.10.1269-1 to -5 (loans on pledge in an inventory of a deceased man's goods). 349 rows.
- To need_review.md: P.Oxy. 1 192, 6 898, 10 1274, 12 1472, 14 1645.

**2026-11-12 (coverage log reorganized)**
- coverage_log.md grouped by corpus and author (alphabetical), titles only; the Murecine tablets (TPSulp. 1-127, read in full) added.

**2026-11-12 (site: label)**
- The keyword box is labelled "Search" again.

**2026-11-12 (site: keyword search)**
- The search box is now "Keywords", like Location: type a word and press Enter to add it; added keywords show as buttons (click to remove); a loan must contain every keyword. Script version 2026-11-12c.

**2026-11-12 (antichretic loans excluded earlier as rent; map Reset zoom)**
- Under the working definition, loans with use of property in place of interest are loans. Added ALD-P.Oxy.36.2773-1 (use of a loom), P.Oxy.47.3355-1, P.Oxy.63.4395-1 (bread-dole rights), P.Mich.3.188-1, P.Mich.3.189-1, P.Mich.10.585-1, P.Mich.11.605-1, P.Mich.12.635-1 (habitation), SB.20.14097-1, SB.8.9765-1 (loans named in cancellations). 342 rows. To need_review.md: P.Oxy. 8 1105 (= 2 339; application only), P.Mich. 9 570 (direction restored, sum lost).
- Site: "Reset zoom" button under the map (back to the whole Mediterranean); Bacchias added to the map places; script version 2026-11-12b.

**2026-11-12 (site: "What is a loan?" popup)**
- The popup is now a small window (at most 640 px wide and 80% of the screen high, scrolling inside) with Hansen's text: definition, testing criteria, interest note, evidence standard.

**2026-11-12 (antichretic loans in the record-office registers)**
- Under the working definition, habitation agreements (ἐνοίκησις: the lender lives in the borrower's house in place of interest) are loans. Added 31 register entries: ALD-P.Mich.2.121.Vo-28 to -38, P.Mich.5.237-3, P.Mich.5.238.Ro-39 to -54, P.Mich.2.128-3 to -5; copies of the same entry in P.Mich. 5 240 and 2 128 entered once (noted). 332 rows.

**2026-11-12 (need_review.md re-judged under the working definition)**
- Added 16 rows from need_review.md (entries removed there): loans on pledge or pawn ALD-P.Oxy.1.114-1/-2, P.Oxy.3.530-1, P.Oxy.63.4393-1; antichretic loan (habitation in place of interest) ALD-P.Oxy.1.104-1; loan with interest in flax ALD-P.Oxy.8.1130-1; ALD-P.Oxy.43.3146-1 (crossed out); money advances in leases ALD-P.Oxy.4.729-1, P.Mich.18.792-1 (the 500-drachma instalment; the cattle not entered); register entries ALD-P.Mich.5.240-4 to -7, P.Mich.2.128-2 (nursling-and-loan agreements), P.Mich.5.238.Ro-37/-38 (loans named in receipts for half repayment). 301 rows.
- Flags of SB 20 14338 and P.Oxy. 82 5320 restated under the definition. Site: Senokomis added to the map places; script version 2026-11-12.

**2026-11-12 (working definition of a loan)**
- New working definition of a loan (Roman mutuum / Greek daneion: money or fungible goods transferred, to be repaid in equivalent later, with or without interest), with a four-part test, a table of borderline cases and an evidence standard; it replaces the earlier rules. Shown on the site: "What is a loan?" (top right of the main page).
- All 285 rows audited against it: all meet it; none removed.

**2026-11-11 (register notes corrected)**
- P.Mich. register rows (69): the note line on sums corrected. The sum in the genitive ("of n drachmas") is the loan's amount and is the volume; a second sum after it is the record office's fee. P.Mich. 2 121 Vo (27 rows) records no fees; its notes had wrongly called the sum a fee. Volumes unchanged (they were already the loan amounts).

**2026-11-11 (lease advances in money and paramone loans)**
- Hansen: an advance inside a lease is a loan if money is given, not goods; paramone loans (work in place of interest, principal repaid) are loans.
- Added ALD-P.Oxy.50.3589-1, P.Oxy.8.1125-1, SB.10.10274-1 (lease advances in money) and ALD-P.Mich.10.587-1, P.Oxy.78.5169-1 (paramone loans; interest column blank, the service in the notes); removed from need_review.md.
- Left in need_review.md (need explanation): P.Oxy. 16 1890 (no repayment stated), P.Oxy. 4 729 (repayment line damaged), P.Mich. 18 792 (cattle plus a 500-drachma instalment), P.Oxy. 14 1630 (advance mixed with expenses); goods advances P.Oxy. 82 5320 and SB 20 14338 stay out.

**2026-11-11 (rule change: need_review.md re-judged, papyri and tablets)**
- Added 14 rows from need_review.md (entries removed there): ALD-TPSulp.59-1, TPSulp.61-1, TPSulp.78-1, P.Mich.Mchl.17-1, P.Mich.9.573-1, P.Mich.13.669-1, P.Mich.15.728-1, P.Oxy.3.511-1, P.Oxy.4.799-1, P.Oxy.31.2586-1, P.Oxy.50.3560-2, P.Oxy.67.4596-1, P.Oxy.75.5070-1, P.Oxy.83.5368-1: money received and owed back ("received and owe", "have and owe"), advances repaid in money outside leases, a cash-book entry, a freight-contract sum to be repaid, a lien naming a loan, an account entry with an unnamed lender.
- Kept in need_review.md for Hansen: advances inside leases (Hansen's earlier rule), paramone loans (service in place of interest), debts of unstated origin, applications, deposits, pawns, fragmentary texts.

**2026-11-11 (rule change: need_review.md re-judged, literary passages)**
- Hansen's rule change: a loan need not be called a loan; money lent and returned counts; groups are valid lenders and borrowers.
- Restored the 10 literary rows removed earlier for group or unnamed parties: ALD-Caes.BC.1.39.3-1, Caes.BC.3.60.5-1, Cic.Att.8.6.4-1, Cic.Att.11.13.4-2, Cic.Att.16.15.5-1, Cic.Verr.2.1.28-1, Liv.31.13.2-1, Liv.32.2.2-1, Plin.Ep.3.11.2-2, Sall.Cat.24-1.
- Added 23 rows from need_review.md (25 entries removed there): ALD-Cic.Att.7.7.2-1, Cic.Att.11.11.2-1, Cic.Caecin.16-1, Cic.Fam.1.7.6-1, Cic.Flac.56-1, Cic.Leg.agr.2.83-1, Cic.Verr.2.1.91-1, Cic.Verr.2.1.100-1, Cic.Verr.2.2.170-1/-2, Cic.Verr.2.3.165-1, Cic.Verr.2.4.53-1, Liv.6.20.6-1, Liv.23.21.5-1, Nep.Att.2-1, SHA.Alex.Sev.21-1/-2, SHA.Pius.2-1, Suet.Aug.41.1-1, Suet.Iul.27.1-1, Suet.Vesp.4.3-1 (with Tac. Hist. 3.65), Tac.Ann.6.17-1 (with Suet. Tib. 48.1), Val.Max.4.8.3-1.
- Kept in need_review.md: debts of unstated origin, sureties, planned or requested loans, forced levies, loans of objects for use, possibly invented epigram persons.
- Site: Athens added to the map places; script version 2026-11-11.

**2026-11-11 (Latin full reading: Tertullian; Latin literature in Perseus finished)**
- Tertullian (30 works) and Pseudo-Tertullian read in full: no loans; borderline cases dropped (Marcion's money given to the church and returned, Anaxagoras' deposit, Christians borrowing from pagans in general). The full reading of the Latin literature in Perseus (canonical-latinLit) is complete, works of fiction skipped (see coverage_log.md).

**2026-11-11 (Latin full reading: Jerome to Sidonius)**
- Added ALD-Sid.Ep.4.24-1: Turpio borrowed from Maximus Palatinus by a written bond at 1% a month (Sidonius, Ep. 4.24; date: about AD 460-467, ten years before the letter).
- Jerome's letters, Minucius Felix, Prudentius, Seneca's moral essays (De Ira etc.) and Sidonius read in full. Dropped: Arvandus' debts to unnamed creditors (Sid. Ep. 1.7) and books lent for copying or use (Sid. Ep. 5.2, 9.11).

**2026-11-10 (Latin full reading: Ammianus to Claudian)**
- Added ALD-Aug.Ep.61.1-1: Augustine borrowed 17 solidi from Macedonius to pay Fascius' tax debt (Augustine, Select Letters 61 = Ep. 268; date: his episcopate, AD 396-430).
- Ammianus, Augustine's letters, Ausonius, Bede, Boethius, Cato's De agricultura and Claudian read in full. 1 entry to need_review.md (Auson. Ep. 16, Theon's 14 Philippi recorded in a note). Dropped: a debt transferred to the fisc and grain sold and restored (Amm. 18.5, 28.1), a debt from a price (Aug. Ep. 21), a book lent for copying (Bede 4.16), Basilius' debts (Boeth. Cons. 1.4).

**2026-11-10 (Latin full reading: Historia Augusta)**
- The 30 lives of the Historia Augusta read in full: no loans; 5 borderline cases dropped (Hadrian's and Pertinax's debts with no lender; lending to many unnamed people by Antoninus Pius and Pertinax; an allowance of equipment to be returned, Claud. 14). No data change.

**2026-11-10 (Latin full reading: Tacitus, Apicius)**
- Tacitus (all five works) and Apicius read in full: no loans entered. 2 entries to need_review.md: Hist. 3.65 (Flavius Sabinus believed to have lent to Vespasian on security of his house and lands, cf. Suet. Vesp. 4.3) and Ann. 2.34 (Piso's claim on Urgulania). Dropped: a borrowed house (Dial. 9.3), contributions to the war later recovered (Hist. 2.84); Hist. 4.47 and Ann. 6.17 already in need_review.md.

**2026-11-10 (Latin full reading: Martial, Pliny the Younger, Suetonius)**
- Read in full: no new loans. Pliny Ep. 3.11.2 and 6.8.4 and Suet. Claud. 16.2 (Rabirius Postumus) already in the data. 5 entries to need_review.md: Martial 3.41 and 9.102 (loans in epigrams, persons possibly invented), Plin. Ep. 2.4.1-2 (Calvina's father's debts) and 3.19.8 (a planned loan), Suet. Vesp. 4.3 (Vespasian's estates mortgaged to his brother). Dropped: Martial's other epigram debts and pawns, Caesar's freedman's debt (Iul. 2.1), Caligula's lending, Vitellius' pawned pearl; Iul. 27.1, Aug. 41.1 and Tib. 48.1 already in need_review.md. Skipped as invented: Silius Italicus.

**2026-11-10 (Latin full reading: Valerius Maximus, Vitruvius, Apuleius, Florus, Gellius, Juvenal)**
- Added ALD-Apul.Apol.76-1: Herennius Rufinus borrowed 400,000 sesterces from an unnamed creditor for his daughter's dowry (Apul. Apol. 76, 92; date of the speech, AD 158-159).
- Gellius 12.12.2 (Sulla's 2,000,000 sesterces to Cicero) already in the data. 2 entries to need_review.md (Val. Max. 6.2.11, Galba's surety for Pompeius' debt; Apul. Apol. 71, 93, Pudentilla's money owed to her sons). Dropped: Considius (4.8.3) and Veturius' bondage (6.1.9) already in need_review.md; a fictitious expensilatio (Val. Max. 8.2.2); a surety for a fine (4.4.7); contributions to the treasury (Florus 1.22); unproven or generic loans (Gell. 14.2, 17.6); a deposit, a loan sought and a pawn in Juvenal's Satires. Skipped as invented: Apuleius' Metamorphoses, Valerius Flaccus.

**2026-11-10 (Latin full reading: Seneca's prose, Statius' Silvae)**
- Seneca's De Beneficiis, De Clementia and Letters, and Statius' Silvae read in full: 1 loan reported, already in the data (Zeno's 500 denarii, ALD-Sen.Ben.4.39.1-1); 2 borderline cases dropped (Marius Nepos' debts paid by Tiberius as a gift, Ben. 2.7; the moneylender Caecilius, Ep. 118.2, already in need_review.md from Cic. Att. 1.12.1). Skipped as invented: the elder Seneca's declamations, Seneca's tragedies and Apocolocyntosis, Statius' Thebaid and Achilleid. No data change.

**2026-11-10 (Latin full reading: Quintilian)**
- Quintilian's Institutio Oratoria read in full: 2 loans reported, both already recorded (Rabirius Postumus' loans to Ptolemy XII, Inst. 9.2.17 = ALD-Cic.Rab.Post.4; Clodia's gold to Caelius, Inst. 5.13.30 = Cic. Cael. 30 in need_review.md); 1 borderline case dropped (Thebans' 100 talents to the Thessalians, 5.10.111, a declamation theme). No data change.

**2026-11-10 (Latin full reading: Persius, Pliny the Elder)**
- Persius and Pliny's Natural History read in full: no loans; 5 borderline cases dropped (Hirrius' eels, 9.55, removed earlier by Hansen; Nicomedes' offer for Cnidus' debt, Crassus Dives' bankruptcy, Sicyon's debts, Milo's total debts: no identified loan). No data change.

**2026-11-10 (Latin full reading: Livy)**
- Livy read in full (all books in Perseus): no loan entered. 3 entries to need_review.md: King Hiero's silver and grain for the propraetor Otacilius, later "to be repaid" (23.21.5, 23.38.12); Antiochus' 400 talents owed to Eumenes (37.45.15); the books of Numa taken by the praetor Petilius (40.29). Borderline cases dropped: debts and loans of unnamed persons, lending to or by many unnamed parties (Manlius' 400 debtors and Publilius' bondage already in need_review.md), contributions and loans of citizens to the state (31.13 and 32.2 removed earlier by Hansen), deposits, supplies on credit, proposals not carried out.

**2026-11-10 (Latin full reading: Celsus, Columella, Curtius Rufus, Horace)**
- 9 works read in full (see coverage_log.md): no loans; 1 entry to need_review.md (Hor. Ep. 1.7, a promised loan); 4 borderline cases dropped (royal and soldiers' debts in Curtius 10.2; Damasippus' unnamed creditor and Nasica's debt in Horace's Satires). No data change.

**2026-11-10 (94 borderline cases from the Latin full reading)**
- The 94 borderline cases flagged by the reading agents (126 Latin works) reviewed: 28 added to need_review.md (debts not said to arise from loans, loans of objects for use, sureties, planned or disputed loans, forced levies, lending to unnamed communities); 16 already in need_review.md or ald.csv; 50 dropped as not loans (troops "lent", gifts, bribes, rhetoric, general statements, debts with no identified party) or cases Hansen already removed (Caes. BC 1.39.3, 3.60.5, Verr. 2.1.28, Att. 16.15.5, Sall. Cat. 24). No data change.

**2026-11-10 (need_review.md reorganized)**
- need_review.md reorganized for review by hand (Hansen): columns Source, Lines, Text (original and English), Flagged for review; no description; entries grouping several documents split into one row per document (153 rows).

**2026-11-10 (Latin full reading, first stop: 126 works)**
- The 16 loans reported by the full reading of 126 Latin works (see coverage_log.md) checked against the texts, ald.csv and need_review.md: 12 already in the data; 2 already in need_review.md (Verr. 2.3.165, the tax companies not named; Caesar's claim on Cicero, Att. 5.1.2 / 7.3.11); 2 added to need_review.md (Verr. 2.1.100-102, Att. 11.11.2). No rows added.
- ALD-Cic.Flac.51-1: borrower corrected from "Apollonides" to Lysanias ("abduxisti Temno Apollonidem" = took him from Temnus to the town of Apollonis).

**2026-11-09 (specific loans only)**
- Removed 10 literary rows that mention borrowing without a specific loan (Hansen: "i only want you to include specific loans, not literally any mention of lending"): ALD-Caes.BC.1.39.3-1, ALD-Caes.BC.3.60.5-1, ALD-Cic.Att.8.6.4-1, ALD-Cic.Att.11.13.4-2, ALD-Cic.Att.16.15.5-1, ALD-Cic.Verr.2.1.28-1, ALD-Liv.31.13.2-1, ALD-Liv.32.2.2-1, ALD-Plin.Ep.3.11.2-2, ALD-Sall.Cat.24-1. Database: 230 loans.

**2026-11-09 (Latin authors)**
- Added 11 loans from Latin authors other than Cicero (Perseus, CC BY-SA 4.0): ALD-Caes.BC.1.39.3-1 - ALD-Sen.Ben.4.39.1-1 (Caesar, Nepos, Sallust, Livy, Seneca, Gellius, Pliny the Younger; 210 BC - AD 107). 9 entries added to `need_review.md`. Database: 240 loans.

**2026-11-09 (spouses)**
- Husbands, wives and mothers identified by a named person stand without "(unnamed)" (Hansen), as patronymics: 25 rows of the Michigan registers (P.Mich. 2 121 Vo, 5 237, 238 Ro, 240, 2 128), e.g. "Orseus; wife of Orseus". Database: 229 loans.

**2026-11-09 (unnamed parties)**
- Unnamed parties keep the form "others (unnamed)" (Hansen): ALD-Cic.Att.8.6.4-1, ALD-Cic.Att.11.13.4-2, ALD-Cic.Verr.2.1.28-1. Patronymics and matronymics count as names, "(unnamed)" dropped: ALD-Cic.Att.10.11.2-1 (son of Quintus Axius), ALD-P.Mich.5.238.Ro-7 (son of Thenkebkis). Database: 229 loans.

**2026-11-09 (Cicero)**
- Added 16 loans from Cicero (all works in the Perseus Latin texts, 281 passages with loan vocabulary read; texts CC BY-SA 4.0): ALD-Cic.Att.5.21.10-1 - ALD-Cic.Verr.2.1.28-1 (letters to Atticus, Pro Flacco, In Pisonem, Pro Rabirio Postumo, De haruspicum responso, In Verrem; 73-44 BC). 10 entries added to `need_review.md`. Map: Rome located (Pleiades). Database: 229 loans.

**2026-11-09 (Murecine tablets)**
- Added 10 loans from the Murecine tablets (archive of the Sulpicii, Puteoli, AD 37-52; all 127 tablets of TPSulp. reviewed, texts from EDCS via LIST, CC BY 4.0): ALD-TPSulp.51-1 - ALD-TPSulp.67-1. 9 entries added to `need_review.md`. Map: Puteoli located (Pleiades). Database: 213 loans.

**2026-11-09 (Michigan series done)**
- Reviewed the remaining Michigan series: O.Mich. 1-4 (1,142 numbers), P.Cair.Mich. 1-3 (60), P.Mich.Aphrod. (1), P.Mich.Mchl. (28), O.Mich.Copt. (1, no text); 14 candidates read, no loans. 3 entries added to `need_review.md`. Database: 203 loans (unchanged).

**2026-11-09 (P.Mich. registers)**
- Added 71 loans from the record-office registers and abstracts of Tebtunis (Hansen: "enter them"): ALD-P.Mich.2.121.Vo-1 - 27 (AD 42), ALD-P.Mich.5.237-1 - 2 (AD 43), ALD-P.Mich.5.238.Ro-1 - 36 (AD 46), ALD-P.Mich.5.240-1 - 3, ALD-P.Mich.2.128-1 (AD 46), ALD-P.Mich.5.241-1 - 2 (AD 16). One row per loan entry; entries repeated in other registers (P.Mich. 2 124, 128; 5 239, 240) entered once, variants in the notes; loans with habitation in place of interest left out. 6 entries added to `need_review.md`. Database: 203 loans.

**2026-11-09 (P.Mich.)**
- Added 15 loans from the Michigan papyri (P.Mich. 1-21; 866 numbers reviewed, 787 with a text online): ALD-C.Epist.Lat.154-1, ALD-P.Mich.1.32-1 - ALD-P.Mich.12.633-1. The record-office registers (P.Mich. 2, 5) are not yet entered. 7 entries added to `need_review.md`. Map: seven Egyptian places located (Pleiades). `coverage_log.md` (Hansen) restructured. Database: 132 loans.

**2026-11-08 (P.Oxy. 72-88)**
- Added 16 loans from P.Oxy. 72-88, the last volumes on papyri.info (all 595 numbers reviewed; 444 with a text): ALD-P.Oxy.72.4896-1 - ALD-P.Oxy.87.5592-1. 7 entries added to `need_review.md`. P.Oxy. series complete. Database: 117 loans.

**2026-11-08 (P.Oxy. 62-71)**
- Added 11 loans from P.Oxy. 62-71 (all 526 numbers reviewed; 270 with a text on papyri.info): ALD-P.Oxy.63.4394-1 - ALD-P.Oxy.71.4835-1. 4 entries added to `need_review.md`. Map: Alexandria and Constantinople located (Pleiades). Database: 101 loans.

**2026-11-08 (column order)**
- Columns reordered (Hansen): id, place, date, duration (years), borrower, lender, volume, currency, interest (%), notes; same order on the site. No data changed. Database: 90 loans.

**2026-11-08 (P.Oxy. 52-61)**
- Added 4 loans from P.Oxy. 52-61 (all 486 numbers reviewed; 294 with a text on papyri.info): ALD-P.Oxy.55.3798-1, ALD-P.Oxy.61.4120-1, ALD-P.Oxy.61.4124-1, ALD-P.Oxy.61.4125-1. 5 entries added to `need_review.md`. Database: 90 loans.

**2026-11-08 (P.Oxy. 48 3393)**
- Added ALD-P.Oxy.48.3393-1 (Hansen: "add"; loan from unnamed moneylenders, sum not given), moved from `need_review.md`. Database: 86 loans.

**2026-11-08 (P.Oxy. 42-51)**
- Added 10 loans from P.Oxy. 42-51 (all 640 numbers reviewed; 499 with a text on papyri.info): ALD-P.Oxy.44.3198-1 - ALD-P.Oxy.50.3599-1. 8 entries added to `need_review.md`. Map: Sinary located (Pleiades). Database: 85 loans.

**2026-11-07 (decisions)**
- P.Oxy. 36 2773 (loom used in place of interest) removed from `need_review.md`: excluded entirely (Hansen). ALD-SB.14.11847-1 stays in the data. Database: 75 loans.

**2026-11-07 (P.Oxy. 32-41)**
- Added 7 loans from P.Oxy. 32-41 (all 379 numbers reviewed; 249 with a text on papyri.info): ALD-P.Oxy.34.2722-1, ALD-P.Oxy.36.2774-1, ALD-P.Oxy.36.2775-1 - 2 (estate seed loans), ALD-P.Oxy.38.2834-1, ALD-P.Oxy.38.2848.Vo-1, ALD-P.Oxy.41.2956-1 (state seed loan). 1 text added to `need_review.md`. Database: 75 loans.

**2026-11-07 (lenders)**
- Lenders that are not named persons now in a standard form (Hansen): `state (public granary)` (ALD-P.Oxy.7.1024-1, 10.1262.Ro-1, 18.2185-1), `Oxyrhynchus (city council)` (12.1501-1), `Apion (heirs)` (16.1976-1), `friends (unnamed)` (14.1665-1). Translation of ALD-SB.14.11847-1 corrected ("lent" in l. 4). Database: 68 loans.

**2026-11-07 (P.Oxy. 22-31)**
- Added 2 loans from P.Oxy. 22-31 (all 293 numbers reviewed; 105 with a text on papyri.info): ALD-P.Oxy.22.2350-1, ALD-P.Oxy.27.2471-1. 3 texts added to `need_review.md`. Database: 68 loans.

**2026-11-07 (P.Oxy. 19-21)**
- Added 1 loan from P.Oxy. 19-21 (all 101 numbers reviewed; 42 with a text on papyri.info): ALD-P.Oxy.19.2237-1. Database: 66 loans.

**2026-11-07 (P.Oxy. 15-18)**
- Added 8 loans from P.Oxy. 15-18 (all 409 numbers reviewed; 307 with a text on papyri.info): ALD-P.Oxy.16.1891-1 - ALD-P.Oxy.18.2185-1. 4 texts added to `need_review.md`. Database: 65 loans.

**2026-11-07 (P.Oxy. 12-14)**
- Added 13 loans from P.Oxy. 12-14 (all 377 numbers reviewed; 345 with a text on papyri.info): ALD-P.Oxy.12.1471-1 - ALD-P.Oxy.14.1724-2, ALD-SB.30.17614-1. 10 texts added to `need_review.md`. Database: 57 loans.

**2026-11-07 (P.Oxy. 9-11)**
- Added 3 loans from P.Oxy. 9-11 (all 229 numbers reviewed; 140 with a text on papyri.info): ALD-P.Oxy.10.1262.Ro-1 (state seed loan), ALD-P.Oxy.10.1282-1, ALD-SB.14.11847-1. 3 texts added to `need_review.md`. Database: 44 loans.

**2026-11-07 (state seed loans)**
- State seed loans kept, noted as such (Hansen): added ALD-P.Oxy.7.1024-1; P.Oxy. 7 1031 (application only) added to `need_review.md`. Database: 41 loans.

**2026-11-07 (P.Oxy. 6-8)**
- Added 4 loans from P.Oxy. 6-8 (all 325 numbers reviewed; 232 with a text on papyri.info): ALD-P.Oxy.7.1040-1, ALD-P.Oxy.7.1042-1, ALD-P.Oxy.8.1118-1, ALD-P.Oxy.8.1132-1. 10 texts added to `need_review.md` (incl. P.Oxy. 8 1130). Database: 40 loans.

**2026-11-07 (interest method)**
- ALD-P.Oxy.1.98-1: calculated interest now (extra sum / sum lent / years) = 1.68-1.75 (was 3.29, a rate on the balance still owed). Database: 36 loans.

**2026-11-07 (calculated interest)**
- Calculated rates where no rate is stated but the sums and dates are given, with the working in the notes: ALD-P.Oxy.1.98-1 (3.29), ALD-SB.14.11491-1 (72.25). Database: 36 loans.

**2026-11-07 (interest)**
- Columns renamed `interest (%)` and `duration (years)`. Interest is now the rate in percent per year (simple, monthly rate x 12): 6 loans with a rate (12, 6 or 8); the rate as written and loans called interest-bearing without a rate are in the notes (`Interest: ...`). Database: 36 loans.

**2026-11-07 (duration)**
- `duration` is now the term in years as a number (e.g. `0.28`, `1.92-2.00` when a date is known only to the month); the term as written moved to the notes (`Term: ...`). 14 loans have a computed duration; 2 terms are not computable (dates lost). Database: 36 loans.

**2026-11-07 (IDs, final)**
- The 11 texts only described in P.Oxy. now carry the citation of the edition that prints their text, as scholars cite them (Hansen): ALD-P.Oxy.2.304-1 -> ALD-SB.10.10246-1, 2.305-1 -> ALD-SB.10.10222-1, 2.319-1 -> ALD-SB.10.10238-1, 2.320-1 -> ALD-SB.14.11491-1, 2.323-1 -> ALD-SB.10.10234-1, 2.343-1 -> ALD-P.Dubl.6-1, 2.362-1 -> ALD-SB.20.14096-1, 2.373-1 -> ALD-ZPE.222.179-1, 3.592-1 -> ALD-SB.12.10781.Ro-1, 3.636-1 -> ALD-Stud.Pal.4.p.114-1, 4.836-1 -> ALD-SB.26.16745-1 (all old IDs ALD-P.Oxy.). Source lines read e.g. "SB 10 10246 (= P.Oxy. 2 304 descr.)"; same in `need_review.md`. Database: 36 loans.

**2026-11-07 (IDs)**
- The 11 re-edited texts from P.Oxy. 2-4 now carry their P.Oxy. number (Hansen): ALD-P.Dubl.6-1 -> ALD-P.Oxy.2.343-1, ALD-SB.10.10246-1 -> ALD-P.Oxy.2.304-1, ALD-SB.10.10222-1 -> 2.305-1, ALD-SB.10.10238-1 -> 2.319-1, ALD-SB.14.11491-1 -> 2.320-1, ALD-SB.10.10234-1 -> 2.323-1, ALD-SB.20.14096-1 -> 2.362-1, ALD-ZPE.222.179-1 -> 2.373-1, ALD-SB.12.10781r-1 -> 3.592-1, ALD-Stud.Pal.4.p.114-1 -> 3.636-1, ALD-SB.26.16745-1 -> 4.836-1 (all ALD-P.Oxy.). Source lines now read e.g. "P.Oxy. 2 304 (= SB 10 10246)". Database: 36 loans.

**2026-11-07 (P.Oxy. 2-5)**
- Added 30 loans from P.Oxy. 2-5 (all 599 numbers reviewed; 401 with a text on papyri.info): ALD-P.Oxy.2.237-1 - ALD-P.Oxy.4.836-1 (IDs as corrected below). 16 loan-like texts added to `need_review.md`. Note of ALD-P.Oxy.1.133-1 re-rendered (spacing of illegible letters in l. 28). Database: 36 loans.

**2026-11-07 (notes)**
- Notes of the 6 P.Oxy. 1 loans: remarks shortened, no "Notes:" heading, nothing repeated from the fields.

**2026-11-07 (rename)**
- `semi_loans.md` renamed `need_review.md`.

**2026-11-07 (P.Oxy. 1)**
- Added ALD-P.Oxy.1.68-1 - ALD-P.Oxy.1.133-1 (6 loans): P.Oxy. 1, all 211 numbers reviewed (177 with a text on papyri.info). 4 loan-like texts not entered listed in `need_review.md`. Notes now end with a Notes section and the credit line. Database: 6 loans.

**2026-11-07 (restart)**
- New structure: 10 fields (id, borrower, lender, volume, currency, interest, date, duration, place, notes); notes = hyperlinked source, original text, English translation; period, source and source_url columns dropped; year renamed date. New IDs: `ALD-` + source citation + loan number, e.g. `ALD-P.Oxy.3.506-1`. Codebook and website updated.
- Database restarted. `ald.csv` emptied (header only); all 1,349 previous loans (ALD-000001 - 001802) moved unchanged to `ald1.csv` as an archive. Database: 0 loans.

**2026-10-18 (data moved from Supabase to `ald.csv`)**
- The data now lives in `ald.csv` in this repository, like the Ancient Taxation Database; the website reads the CSV. Exported from Supabase and checked field by field (checksums of all fields and notes identical). Supabase schema file and release workflow removed; the period table is now in the codebook.
- The export holds 1,349 loans, not the 944 last logged: 405 of the 555 rows removed by the formal-loan audit only for a missing borrower, lender or principal had been put back in the database (a restore Hansen approved) without a change-log entry. The other 150 of those 555 were not restored: ALD-000703, 000705 - 000706, 000708, 000713 - 000715, 000718 - 000720, 000724 - 000725, 000733, 000735, 000740, 000746, 000753 - 000756, 000758, 000765, 000769, 000772, 000780, 000785 - 000786, 000790, 000793, 000796, 000806, 000816, 000829 - 000830, 000832, 000835 - 000836, 000840, 000842, 000845, 000858, 000860 - 000863, 000985, 000987 - 000989, 000993 - 000997, 001001, 001008, 001010, 001012, 001015, 001019 - 001021, 001032, 001035 - 001037, 001039, 001041, 001045, 001048, 001052, 001064, 001067 - 001071, 001256 - 001257, 001266, 001272, 001280 - 001281, 001284 - 001285, 001290 - 001301, 001304 - 001310, 001313, 001315 - 001316, 001318 - 001319, 001321, 001324 - 001327, 001330, 001334, 001337, 001343 - 001344, 001349 - 001352, 001359, 001369 - 001370, 001372, 001374, 001377, 001380 - 001381, 001383 - 001384, 001388 - 001395, 001411 - 001412, 001414 - 001419, 001426. Database: 1,349 loans.

**2026-10-07 (re-check of excluded debts under the current rule)**
- Added ALD-001681 - 001802 (122 loans, 113 documents): papyri previously excluded as debt acknowledgements, advances repaid in money, or earlier loans named in receipts, re-read under Hansen's current rule (every unique debt transaction where money or goods were received to be returned). Ptolemaic, Roman, Late Roman and Early Islamic Egypt, plus one each from Nessana, Constantinople and the Euphrates. Database: 944 loans.

**2026-10-07 (Coptic loans, Crum 1909)**
- Added ALD-001670 - 001680 (11 loans): P.Ryl.Copt. 191-207, Coptic loan and debt acknowledgements from the Hermopolite nome (Early Islamic Egypt). Original text unavailable; English from W. E. Crum, Catalogue of the Coptic Manuscripts in the John Rylands Library (1909). Database: 822 loans.

**2026-10-07 (Early Islamic Egypt pass)**
- Added ALD-001666 - 001669 (4 loans): Greek and Coptic papyri from Egypt dated AD 642-800 (DDbDP; Early Islamic Egypt). Database: 811 loans.

**2026-10-07 (removal)**
- Removed ALD-001607 (Plin. HN 9.171, Hirrius's moray eels for Caesar): not a loan (Hansen). Database: 807 loans.

**2026-10-07 (Late Antique full-text pass)**
- Added ALD-001659 - 001665 (7 loans): Late Antique Egypt (AD 284-641), full-text search of the papyri not tagged as loans in HGV (383 documents with loan vocabulary reviewed under the formal-loan rule, 6 with loans): Hermopolis, Arsinoite nome, Oxyrhynchus, and two loans made at Constantinople (P.Oxy. 63 4397). Database: 808 loans.

**2026-10-07 (formal-loan audit)**
- Hansen's rule applied to the whole database: a row must formally be one individual loan (loan contract, acknowledgement, loan-register entry, or a text stating the loan), not a sale, lease, advance, deposit, debt, treasury payment, gift or other transaction, with borrower, lender and principal given. Removed 643 rows (run by Hansen in the SQL Editor, verified). Database: 801 loans.
- Removed, borrower, lender or principal not given or not one individual loan (555): ALD-000005, 000008, 000017, 000019, 000022 - 000024, 000028, 000044, 000049, 000055, 000057, 000072, 000077, 000083 - 000084, 000089, 000092 - 000093, 000096, 000107, 000111, 000114 - 000115, 000125, 000132, 000151 - 000153, 000156, 000160, 000164, 000166, 000168 - 000169, 000171, 000173, 000175, 000178 - 000179, 000188 - 000189, 000193, 000197, 000208 - 000209, 000211, 000217, 000226, 000230, 000233, 000243 - 000245, 000249, 000251 - 000252, 000256, 000258, 000260 - 000263, 000287 - 000288, 000294, 000297, 000303, 000310 - 000311, 000313, 000316, 000323 - 000325, 000329, 000332, 000339, 000347 - 000349, 000352, 000354, 000363, 000367, 000370, 000372 - 000373, 000376, 000380, 000382, 000384, 000387, 000389, 000396 - 000397, 000399 - 000406, 000409, 000416 - 000418, 000420 - 000421, 000423 - 000424, 000433, 000435 - 000437, 000441, 000446, 000451, 000456, 000463, 000466 - 000467, 000474, 000477 - 000478, 000493, 000495, 000502 - 000505, 000514, 000518 - 000520, 000522, 000524 - 000525, 000528, 000531, 000534, 000536 - 000540, 000547 - 000550, 000553, 000557, 000560 - 000561, 000567 - 000568, 000572, 000581 - 000582, 000586 - 000591, 000593, 000604 - 000608, 000610, 000613, 000615, 000617, 000620 - 000621, 000637 - 000639, 000646 - 000647, 000654, 000661, 000678, 000680, 000686, 000688, 000690, 000692, 000695, 000697 - 000698, 000702 - 000703, 000705 - 000706, 000708, 000713 - 000715, 000718 - 000720, 000724 - 000725, 000733, 000735, 000740, 000746, 000753 - 000756, 000758, 000765, 000769, 000772, 000780, 000785 - 000786, 000790, 000793, 000796, 000806, 000816, 000829 - 000830, 000832, 000835 - 000836, 000840, 000842, 000845, 000858, 000860 - 000863, 000985, 000987 - 000989, 000993 - 000997, 001001, 001008, 001010, 001012, 001015, 001019 - 001021, 001032, 001035 - 001037, 001039, 001041, 001045, 001048, 001052, 001064, 001067 - 001074, 001077 - 001078, 001082, 001086, 001088, 001090, 001092 - 001093, 001095 - 001096, 001101 - 001102, 001104 - 001105, 001110, 001120 - 001125, 001127 - 001128, 001132 - 001134, 001136 - 001137, 001141 - 001145, 001150 - 001152, 001155 - 001156, 001158 - 001159, 001168 - 001169, 001176, 001181 - 001183, 001194 - 001196, 001198, 001201, 001203 - 001204, 001215 - 001216, 001218, 001223, 001230, 001232 - 001234, 001245, 001249, 001256 - 001257, 001266, 001272, 001280 - 001281, 001284 - 001285, 001290 - 001301, 001304 - 001310, 001313, 001315 - 001316, 001318 - 001319, 001321, 001324 - 001327, 001330, 001334, 001337, 001343 - 001344, 001349 - 001352, 001359, 001369 - 001370, 001372, 001374, 001377, 001380 - 001381, 001383 - 001384, 001388 - 001395, 001411 - 001412, 001414 - 001419, 001426 - 001428, 001430 - 001435, 001439 - 001440, 001444 - 001445, 001448 - 001458, 001460, 001470, 001472 - 001473, 001475, 001477 - 001478, 001482, 001484 - 001485, 001487 - 001488, 001490 - 001494, 001496 - 001498, 001505 - 001528, 001545, 001547 - 001559, 001562 - 001564, 001566, 001568 - 001569, 001571, 001576 - 001579, 001582, 001584, 001589, 001591 - 001597, 001599 - 001606, 001608 - 001614, 001616, 001620 - 001624, 001627, 001635, 001638 - 001647, 001649 - 001656, 001658.
- Removed, not formally an individual loan (88): ALD-000102, 000108, 000130, 000185, 000207, 000239, 000255, 000264, 000278, 000280, 000298, 000369, 000386, 000393, 000443, 000445, 000465, 000492, 000494, 000497, 000507, 000574, 000592, 000603, 000643, 000650, 000701, 000707, 000768, 000808, 000850, 000867, 000873, 000984, 000990, 001038, 001087, 001126, 001131, 001139 - 001140, 001147 - 001149, 001171, 001199, 001202, 001205, 001207, 001213, 001219 - 001222, 001231, 001235, 001242, 001258 - 001265, 001267 - 001271, 001273 - 001274, 001341, 001387, 001396 - 001399, 001467 - 001469, 001471, 001480 - 001481, 001489, 001590, 001628, 001630.

**2026-10-07 (Greek and Roman world)**
- Added ALD-001258 - 001556 (299 loans): Greek inscriptions, all regions and periods (PHI Searchable Greek Inscriptions; 959 texts with loan vocabulary reviewed, 98 with loans): Delian temple loans, Athenian loans from the treasuries of Athena, eranos loans on Attic mortgage stones (horoi), city loans (Arcesine, Carthaea, Coresia, Miletus, Orchomenus-Nicarete, Simena and others), loans named in honorific decrees.
- Added ALD-001557 - 001658 (102 loans): literary sources (Perseus Digital Library; 2,559 passages with loan vocabulary reviewed, 100 loans), chiefly Demosthenes' private speeches, Isocrates, Aeschines, Xenophon, Plutarch, Josephus and Cicero; and two Dacian wax-tablet loans of AD 162 (CIL 3 p. 930 no. 3 and p. 934 no. 5: ALD-001625, 001626).
- New periods (standard periodization): Archaic, Classical and Hellenistic Greece, Achaemenid and Hellenistic Asia Minor, Roman Asia, Classical and Hellenistic Black Sea and Sicily, Roman Sicily, Roman Macedonia, Roman Bithynia, Roman Africa, Roman Dacia, Late Period Egypt. Database: 1,444 loans.

**2026-10-07**
- Added ALD-000978 - 001257 (280 loans): Late Antique Egypt (AD 284-641), papyri tagged as loans in HGV (652 documents reviewed, 265 with loans), plus loans from Nessana (Palaestina) and Constantinople; periods Late Roman, Sasanian and Early Islamic Egypt. Database: 1,043 loans.

**2026-10-06**
- Period: one period per loan (a year range gets the period covering most of it); Roman Egypt split into Early Roman Egypt (30 BC-AD 284) and Late Roman Egypt. Place: region removed (e.g. `Oxyrhynchus, Egypt` -> `Oxyrhynchus`), since the period gives it; the one place known only as `Egypt` is now empty.
- New column `period` (historical period: who ruled the place at the time, e.g. Ptolemaic Egypt, Roman Egypt), computed automatically from year and place; first column of the catalogue and the loan tables, with a Period filter.
- Place names: always the ancient name, Latinized (66 rows changed: Herakleopolis/Herakleopolite -> Heracleopolis/Heracleopolite, Herakleia -> Heraclea, Akoris -> Acoris, Ankyron -> Ancyron, Krokodilo -> Crocodilo, En-gedi -> Engaddi; modern site names Ghoran and Raima replaced by the ancient district / region).
- Removed 104 rows from the alimentary tables of Veleia (CIL 11 1147; ALD-000849, 000876 - 000927) and the Ligures Baebiani (CIL 9 1455; ALD-000864, 000928 - 000977): Trajan's alimentary obligations are not loans (no repayment of the capital). Database: 763 loans.

**2026-10-05**
- Added ALD-000848 - 000977 (130 loans): the Roman world in Latin and Greek documents and inscriptions - wax tablets of the Sulpicii (Puteoli) and of Herculaneum, the alimentary tables of Veleia and the Ligures Baebiani (Trajan's loans to landowners), loans to the city of Gytheum, a Vindonissa tablet, and Latin papyri from Egypt. Sources: Latin papyri in the DDbDP, Epigraphic Database Heidelberg (EDH) and Epigraphic Database Roma (EDR). Database: 867 loans.
- Added ALD-000838 - 000847: Ptolemaic Egypt (332 - 30 BC), full-text search of the Greek papyri for loan vocabulary (191 further documents reviewed, 10 loans). Database: 737 loans.
- Repository cleaned up: `codebook.md` and `schema.sql` moved to `reference/`; review ledger `reviewed.md` removed.
- Substance check of all 770 rows: removed 43 rows that are not loans (advance sales and credit sales, pay for work, rent, dowry, pawns, old debts rewritten as loans, service paying off the money, texts too fragmentary to show a borrowing): ALD-000003, 000011, 000026, 000033, 000060, 000062, 000101, 000105, 000133, 000187, 000253, 000271, 000272, 000274, 000279, 000341, 000350, 000351, 000398, 000414, 000469, 000544, 000563, 000583, 000624, 000625, 000626, 000627, 000641, 000653, 000662, 000665, 000672, 000721, 000734, 000736, 000742, 000747, 000775, 000776, 000782, 000818, 000834. Database: 727 loans.
- Definition of a loan adopted: someone borrows money or goods with the intention of returning it, with or without interest; payments for goods or services are not loans, whatever they are called.
- Added ALD-000837: the second 120-drachma loan of ZPE 199 (2016) 150 (wrongly removed as ALD-000475).
- Loan audit of all 835 rows against the original text: 87 field fixes; removed 66 rows (64 not shown to be a loan by the preserved text, 2 duplicates): ALD-000043, 000056, 000100, 000118, 000124, 000126, 000140, 000149, 000161, 000163, 000167, 000174, 000181, 000183, 000194, 000195, 000198, 000212, 000220, 000225, 000231, 000232, 000277, 000286, 000320, 000335, 000336, 000355, 000371, 000394, 000407, 000408, 000410, 000411, 000425, 000439, 000442, 000482, 000498, 000511, 000517, 000521, 000529, 000530, 000532, 000533, 000546, 000554, 000562, 000571, 000573, 000584, 000585, 000598, 000599, 000600, 000601, 000602, 000609, 000612, 000614, 000649, 000651, 000689, 000704, 000741.
- Added ALD-000615 - 000836: Ptolemaic Egypt (332 - 30 BC), papyri tagged as loans in HGV (361 documents reviewed).
- No currency conversion: 12 rows put back into the document's own units.
- Removed ALD-000475 as a duplicate of ALD-000454 (re-added later as ALD-000837).
- Loan-year check: 24 rows set to the year the loan was made; 10 undated earlier loans given ranges from the text.
- Added ALD-000480 - 000614: Roman Egypt, full-text search of the papyri for loan vocabulary (549 further documents reviewed).

**2026-10-04**
- Field audit of all rows: 96 corrections. Durations standardized with BC/AD equivalents.
- Added ALD-000021 - 000479: Roman Egypt (30 BC - AD 284), papyri tagged as loans in HGV (932 documents reviewed).
- Schema v0.3: year ranges, amounts as written fractions, notes with original text and English translation.
- Added ALD-000001 - 000020: pilot loans, Roman Egypt.

**2026-10-03**
- Database created (Supabase): one table `loans`, one row per loan. Public website launched (`docs/`).
