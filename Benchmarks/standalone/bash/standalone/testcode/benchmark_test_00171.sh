#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_discounts() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data="${user_input:-default}"
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

finalize_discounts "$@"
