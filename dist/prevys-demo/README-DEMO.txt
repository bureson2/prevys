PREVYŠ – LOKÁLNÍ UKÁZKA WEBU
=============================

Tato složka obsahuje produkční ukázku webu. Není potřeba instalovat zdrojový
kód ani vývojové balíčky.

PŘED PRVNÍM SPUŠTĚNÍM
---------------------

Na počítači musí být nainstalovaný Node.js ve verzi 20.9 nebo novější:
https://nodejs.org/

Doporučená je aktuální verze označená LTS. Node.js stačí nainstalovat běžným
instalátorem a poté pokračovat podle systému níže.

MACOS
-----

1. Dvakrát klikněte na soubor START-MAC.command.
2. Pokud macOS první spuštění zablokuje, klikněte na soubor pravým tlačítkem,
   vyberte Otevřít a potvrďte spuštění.
3. Otevře se okno Terminálu a následně webový prohlížeč.
4. Ukázku ukončíte zavřením okna Terminálu nebo stiskem Control + C.

Spouštějte soubor umístěný přímo v rozbalené složce `prevys-demo`. Soubor ve
zdrojové složce projektu `demo` je pouze šablona používaná při tvorbě balíčku.

Pokud macOS oznámí, že soubor nemá oprávnění ke spuštění:

1. Otevřete aplikaci Terminál.
2. Napište `zsh ` včetně mezery.
3. Přetáhněte soubor START-MAC.command z Finderu do okna Terminálu.
4. Stiskněte Enter.

Tento postup soubor spustí přímo přes shell a nevyžaduje změnu oprávnění.

WINDOWS
-------

1. Dvakrát klikněte na soubor START-WINDOWS.bat.
2. Otevře se příkazové okno a webový prohlížeč.
3. Ukázku ukončíte zavřením příkazového okna nebo stiskem Ctrl + C.

RUČNÍ SPUŠTĚNÍ
--------------

Ve složce s ukázkou spusťte příkaz:

node server.js

Poté v prohlížeči otevřete:

http://localhost:3000

POZNÁMKY
--------

- Ukázka funguje pouze po dobu, kdy zůstává otevřené spouštěcí okno.
- Veškerý obsah běží lokálně na daném počítači.
- Pokud je port 3000 obsazený jinou aplikací, je potřeba ji nejprve ukončit.
- Tento balíček slouží k prohlížení návrhu, nikoliv k úpravě obsahu.
