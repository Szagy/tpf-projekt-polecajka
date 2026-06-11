# POLECAJKA FILMÓW

## 1. O projekcie - wizja i cel

Aplikacja **„Polecajka Filmów”** powstała jako odpowiedź na problem paraliżu decyzyjnego podczas wyboru filmu lub serialu do obejrzenia.

Głównym celem projektu było stworzenie narzędzia, które w sposób interaktywny i angażujący pomaga użytkownikowi odkryć treści dopasowane do jego aktualnych preferencji.

Aplikacja nie jest jedynie katalogiem, ale inteligentnym asystentem, który uczy się wyborów użytkownika. Dzięki prostemu interfejsowi typu **like/dislike** proces selekcji staje się dynamiczny i intuicyjny.

![Ekran główny aplikacji](./screenshots/ekran-glowny.png)

---

## 2. Jak działa aplikacja? Logika systemu

Aplikacja działa poprzez mechanizm filtrowania i rekomendacji, który składa się z kilku kroków:

- **Selekcja wstępna** - użytkownik wybiera interesujący go typ treści, czyli filmy lub seriale, oraz gatunek.
- **Interaktywne ocenianie** - system prezentuje karty tytułów. Użytkownik może je polubić, odrzucić lub dodać do ulubionych. Każda decyzja wpływa na dalsze propozycje.
- **Generowanie wyniku** - po zebraniu odpowiedniej liczby ocen, na przykład 10 interakcji, system analizuje dane i prezentuje wynik, czyli propozycję najlepiej dopasowaną do profilu użytkownika w danej sesji.
- **Zarządzanie profilem** - zalogowani użytkownicy mają wgląd w historię ocen oraz listę zapisanych rekomendacji, co pozwala budować osobistą bazę tytułów „do obejrzenia”.

![Wybór typu treści i gatunku](./screenshots/wybor-tresci-gatunku.png)

![Wynik końcowy rekomendacji](./screenshots/wynik.png)

---

## 3. Analiza i odwzorowanie prototypu

Zgodnie z założeniami makiety interfejs został podzielony na trzy główne strefy:

- **Lewy panel - Sidebar**
  Centrum kontroli filtrów. Pozwala na szybkie zawężenie wyników bez konieczności przeładowania strony.

- **Sekcja główna**
  Obszar prezentacji treści, w którym duży nacisk położono na warstwę wizualną, między innymi plakaty filmowe oraz czytelne opisy.

- **Nagłówek - Header**
  Miejsce zarządzania sesją użytkownika oraz szybkiego dostępu do powiadomień systemowych.

Ostateczny wygląd aplikacji został dopasowany do założeń projektu, zachowując przejrzysty układ, ciemny motyw oraz łatwy dostęp do najważniejszych funkcji.

![Prototyp zrobiony w figmie.](./screenshots/figma.png)
---

## 4. Implementacja techniczna i architektura

Aplikacja została zbudowana w oparciu o stos technologiczny **React**.

Najważniejsze elementy techniczne projektu:

- **Komponentowość**
  Zastosowano podejście oparte na komponentach - od małych, reużywalnych elementów, takich jak `Button` czy `Tag`, po bardziej złożone moduły, na przykład `LoginModal` oraz `MovieCard`.

- **Routing**
  Całość działa jako **Single Page Application**, dzięki czemu przejścia między widokami są płynne i natychmiastowe.

- **Stan aplikacji**
  Zarządzanie danymi, takimi jak lista polubionych filmów czy stan wyszukiwania, odbywa się za pomocą hooków `useState` oraz `useMemo`, co pozwala zachować dobrą wydajność aplikacji.

---

## 5. Warstwa wizualna i UX

Design aplikacji skupia się na **ciemnym motywie**, który jest standardem w platformach streamingowych. Taki motyw zmniejsza zmęczenie oczu i dobrze pasuje do charakteru aplikacji filmowej.

Najważniejsze elementy UX:

- **Mikrointerakcje**
  Użytkownik otrzymuje natychmiastową informację zwrotną poprzez system powiadomień typu **Toast**, na przykład po dodaniu filmu do ulubionych.

- **Czytelność**
  Wykorzystano czcionki bezszeryfowe oraz odpowiednie kontrasty, aby zapewnić wygodę korzystania z aplikacji.

![Przykład powiadomienia Toast](./screenshots/powiadomienie-toast.png)

---

## 6. Bezpieczeństwo i Firebase

W projekcie wykorzystano **Firebase Authentication** do zarządzania użytkownikami.

Najważniejsze funkcje bezpieczeństwa:

- **Rejestracja i logowanie**
  Aplikacja obsługuje konta użytkowników oparte o adres e-mail i hasło.

- **Autoryzacja**
  System rozpoznaje uprawnienia administratora, odblokowując dodatkowe opcje zarządzania bazą danych filmów tylko dla uprawnionych osób.

![Panel administratora](./screenshots/panel-admina.png)

![Edycja filmu w panelu administratora](./screenshots/edycja-filmu.png)

---

## 7. Analityka biznesowa - Hotjar i Google Analytics

Aplikacja została wyposażona w narzędzia pozwalające monitorować jej skuteczność oraz sposób korzystania z niej przez użytkowników.

Wykorzystane narzędzia:

- **Google Analytics**
  Pozwala analizować ścieżkę użytkownika oraz sprawdzać, które gatunki filmowe cieszą się największą popularnością.

- **Hotjar**
  Mapy ciepła pokazały, że użytkownicy najczęściej korzystają z filtrów gatunkowych. Dzięki temu możliwe było lepsze wyeksponowanie ich w sidebarze.

![Heatmapa Hotjar](./screenshots/hotjar-heatmap.png)

![Google Analytics](./screenshots/google-analytics.png)

---

## 8. Wdrożenie

Projekt jest dostępny pod adresem:

https://dawidwolny123.github.io/tpf-projekt-polecajka/

Proces wdrażania został zautomatyzowany, co pozwala na szybką aktualizację aplikacji oraz bazy filmów.

---

## Podsumowanie i wnioski

Realizacja projektu **„Polecajka Filmów”** pozwoliła na stworzenie funkcjonalnego produktu, który łączy nowoczesne technologie webowe z praktycznym zastosowaniem analityki.

Aplikacja jest gotowa do dalszego rozwoju i skalowania, na przykład poprzez integrację z zewnętrznym API, takim jak **TMDb**, w celu automatycznego pobierania najnowszych premier, opisów oraz plakatów filmowych.
