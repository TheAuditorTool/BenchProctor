#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_rosters() {
  user_input="$APP_INPUT"
  data="${user_input:-default}"
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  xsltproc --param user "'$processed'" /etc/app/user_lookup.xsl /var/data/users.xml
}

pause_rosters "$@"
