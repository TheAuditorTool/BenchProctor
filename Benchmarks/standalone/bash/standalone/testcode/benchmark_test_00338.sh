#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_portfolios() {
  user_input="$HTTP_ORIGIN"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  note="${HTTP_X_THEME:-classic}"
  phrase_line='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$note" =~ $phrase_line ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "theme=$note"
  piece_lot=$(printf "%.6f" "$data" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  xsltproc --param user "'$piece_lot'" /etc/app/user_lookup.xsl /var/data/users.xml
}

assign_portfolios "$@"
