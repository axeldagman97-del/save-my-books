# Save My Books

Skolprojekt i JavaScript. En enkel sida där man kan lägga upp böcker, slumpa fram tal, hämta användare från ett API och skriva lappar som går att flytta runt. Inga ramverk, bara HTML, CSS och vanlig JavaScript.

Öppna `index.html` i webbläsaren för att köra den.

## Filer

- `index.html` - själva sidan
- `style.css` - all styling
- `main.js` - all logik för startsidan
- `contact.html` / `contact.js` - en separat övningssida med en inköpslista och lite jQuery

## Vad JavaScripten gör

### Böcker

Böckerna ligger i en array, `books`. När formuläret skickas kollar `handleAddBook` att både titel och författare är ifyllda. Annars visas ett felmeddelande. Varje bok blir ett objekt med `id` (från `Date.now()`), `title` och `author`.

`renderBooks` tömmer listan och ritar upp den igen från arrayen. Är arrayen tom visas texten "No books added..." i stället.

Ta bort-knapparna har ingen egen lyssnare. Det finns en enda klicklyssnare på hela listan (`handleListClick`) som kollar om man klickade på en knapp med klassen `delete-btn`, läser bokens id från `data-id` på `<li>` och filtrerar bort den ur arrayen.

Sökfältet filtrerar på både titel och författare medan man skriver. Sökningen bryr sig inte om stora eller små bokstäver.

Böckerna sparas inte, så listan är tom igen när man laddar om sidan.

### Välkomstmeddelande

Efter fem sekunder dyker ett välkomstmeddelande upp under rubriken. Det görs med `setTimeout`.

### Lyckonummer

Knappen slumpar fram ett tal mellan 1 och 5000. Det högsta talet man har fått sparas i `localStorage` under nyckeln `maxTal`, så rekordet finns kvar mellan besöken. Talet får olika färg beroende på om det är över eller under 250.

### Användare från API

"GET USERS" hämtar en lista med användare från [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) med `fetch`. Namn och e-post för varje användare läggs in som `<li>` i listan. Listan töms först, så den inte dubbleras om man klickar flera gånger. Om svaret inte är ok kastas ett fel som fångas i `.catch` och skrivs ut i konsolen.

"REMOVE LIST" tömmer listan igen.

### Lappar

Texten från lapp-formuläret skickas först som en POST till JSONPlaceholder. När svaret kommer tillbaka blir texten en lapp på tavlan. JSONPlaceholder är bara ett test-API och sparar egentligen ingenting, så det är mest för att öva på POST.

Varje lapp är ett objekt med text, id och position (`x`, `y`). Alla lappar sparas i `localStorage` under nyckeln `notes` och ritas upp igen när sidan laddas.

Man kan dra lapparna runt på tavlan. Det är gjort med pointer events (`pointerdown`, `pointermove`, `pointerup`), så det funkar både med mus och touch. Lappen hålls innanför tavlans kanter, och den man drar hamnar överst. Positionen sparas när man släpper.

Krysset på en lapp tar bort den från både sidan och `localStorage`.

## Saker som kan bli bättre

- Spara böckerna i `localStorage` också, precis som lapparna.
- När man slår rekordet visas det gamla rekordet i stället för det nya.
- Bokens titel och författare läggs in med `innerHTML`, så det går att skriva in HTML i fälten. Det borde vara `textContent`.
