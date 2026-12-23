#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_teams() {
  user_input="$QUERY_STRING"
  quote="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$quote" in
    "{"*) data="${quote%"${quote##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  section_extent="${HTTP_X_VIEW:-summary}"
  passage='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$section_extent" =~ $passage ]]; then echo "invalid"; exit 1; fi
  printf 'X-View: %s\r\n' "$section_extent"
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

update_teams "$@"
