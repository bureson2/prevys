#!/bin/zsh

SCRIPT_DIRECTORY="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIRECTORY"

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js není nainstalovaný. Nainstalujte aktuální LTS verzi z https://nodejs.org/"
  echo "Poté tento soubor spusťte znovu."
  read -r "?Stiskněte Enter pro zavření..."
  exit 1
fi

echo "Spouštím lokální ukázku Prevyš na http://localhost:3000"
echo "Ukázku ukončíte stiskem Control + C."

if [[ ! -f "server.js" ]]; then
  PROJECT_DEMO="$SCRIPT_DIRECTORY/../dist/prevys-demo"

  if [[ -f "$PROJECT_DEMO/server.js" ]]; then
    cd "$PROJECT_DEMO"
  else
    echo ""
    echo "Soubor server.js nebyl nalezen."
    echo "Spusťte START-MAC.command z rozbalené složky prevys-demo."
    read -r "?Stiskněte Enter pro zavření..."
    exit 1
  fi
fi

(sleep 2 && open "http://localhost:3000") &
PORT=3000 HOSTNAME=localhost node server.js
