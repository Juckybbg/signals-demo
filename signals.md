# Kommunikation zwischen App und CounterComponent (Signals)

## Überblick
Die App-Komponente nutzt drei Signal-Arten, um mit der CounterComponent zu kommunizieren:
- **Input-Signal**: Übergibt einen Startwert an die CounterComponent.
- **Output-Signal**: Empfängt Updates aus der CounterComponent.
- **Model-Signal (Two-Way-Binding)**: Teilt und synchronisiert einen gemeinsamen Wert in beide Richtungen.

## App → CounterComponent (Input)
- Die App stellt `parentCount` als Signal bereit.
- Die CounterComponent empfängt den Wert über `initialCount`.
- Der Wert ist read-only im Child.

**Ablauf**
1. App setzt `parentCount`.
2. Template bindet `[initialCount]="parentCount()"`.
3. CounterComponent liest `initialCount()` im Template.

## CounterComponent → App (Output)
- Die CounterComponent sendet Updates über `countChanged`.
- Die App empfängt diese Events und speichert sie in `receivedCount`.

**Ablauf**
1. CounterComponent ändert `count` in `increment()` oder `double()`.
2. CounterComponent ruft `countChanged.emit(...)` auf.
3. App bindet `(countChanged)="receivedCount.set($event)"`.

## App ⇄ CounterComponent (Model, Two-Way)
- Die App nutzt `sharedCount` als gemeinsames Signal.
- Die CounterComponent bindet mit `[(count)]` an dieses Signal.
- Änderungen wirken in beide Richtungen.

**Ablauf**
1. App bindet `[(count)]="sharedCount"`.
2. CounterComponent schreibt über `count.set(...)` oder `count.update(...)`.
3. App sieht den neuen Wert via `sharedCount()`.

## Relevante Stellen im Code
- App-Template: [src/app/app.html](src/app/app.html)
- App-Logik: [src/app/app.ts](src/app/app.ts)
- Counter-Template: [src/app/ui/counter/counter.html](src/app/ui/counter/counter.html)
- Counter-Logik: [src/app/ui/counter/counter.ts](src/app/ui/counter/counter.ts)
