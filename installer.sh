#!/bin/bash
# Installe ou met à jour passnautiquevar.fr sur le serveur (nginx + certificat). Peut être relancé sans risque.
set -euo pipefail
D=passnautiquevar.fr; IP=187.124.50.111; R=/var/www/passnautiquevar
F=/etc/nginx/sites-available/passnautiquevar; L=/etc/nginx/sites-enabled/passnautiquevar
CERT=/etc/letsencrypt/live/$D

[ -d "$R/public" ] || { echo "Dossier $R absent"; exit 1; }
[ -f "$F" ] && cp "$F" "/root/passnautiquevar.nginx.sauvegarde"

activer() {
  ln -sfn "$F" "$L"
  if nginx -t 2>/tmp/nginx-pnv.log; then systemctl reload nginx
  else
    cat /tmp/nginx-pnv.log
    if [ -f /root/passnautiquevar.nginx.sauvegarde ]; then cp /root/passnautiquevar.nginx.sauvegarde "$F"; else rm -f "$L"; fi
    echo "ECHEC : réglage nginx refusé et retiré, les autres sites ne sont pas touchés."; exit 1
  fi
}

if [ ! -f "$CERT/fullchain.pem" ]; then
  cat > "$F" <<N
server {
    listen 80;
    server_name $D www.$D;
    root $R/public;
}
N
  activer
  for n in $D www.$D; do
    for i in $(seq 1 30); do
      dig +short A $n @1.1.1.1 | grep -qx "$IP" && break
      [ $i = 30 ] && { echo "ECHEC : $n ne pointe pas encore vers $IP. Relance la même commande dans 10 minutes."; exit 1; }
      sleep 10
    done
  done
  certbot certonly --nginx -n -d $D -d www.$D --cert-name $D
fi

cat > "$F" <<N
server {
    listen 80;
    server_name $D www.$D;
    return 301 https://www.$D\$request_uri;
}
server {
    listen 443 ssl;
    server_name $D;
    ssl_certificate $CERT/fullchain.pem;
    ssl_certificate_key $CERT/privkey.pem;
    return 301 https://www.$D\$request_uri;
}
server {
    listen 443 ssl;
    server_name www.$D;
    ssl_certificate $CERT/fullchain.pem;
    ssl_certificate_key $CERT/privkey.pem;
    root $R/public;
    index index.html;
    charset utf-8;
    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml text/plain application/xml text/xml;
    add_header X-Content-Type-Options nosniff;
    location /_astro/ { expires 1y; }
    location /media/ { expires 7d; }
    location / { try_files \$uri \$uri/ =404; }
}
N
activer
code=$(curl -s -o /dev/null -w '%{http_code}' --resolve www.$D:443:127.0.0.1 https://www.$D/)
[ "$code" = 200 ] && echo "OK : https://www.$D est en ligne" || { echo "ECHEC : réponse $code"; exit 1; }
