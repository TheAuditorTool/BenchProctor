#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_deposits() {
  user_input="$QUERY_STRING"
  quote="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$quote" in
    "{"*) data="${quote%"${quote##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  quote_group="${HTTP_X_VIEW:-summary}"
  heading='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$quote_group" =~ $heading ]]; then echo "invalid"; exit 1; fi
  printf 'X-View: %s\r\n' "$quote_group"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

resume_deposits "$@"
