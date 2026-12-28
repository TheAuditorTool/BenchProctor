#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_visits() {
  user_input="${HTTP_X_TAG%%, *}"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  piece_sheet="${HTTP_X_REGION:-emea}"
  fragment_piece='^[a-zA-Z0-9%._]+$'
  if [[ ! "$piece_sheet" =~ $fragment_piece ]]; then echo "invalid"; exit 1; fi
  printf 'X-Region: %s\r\n' "$piece_sheet"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

reassign_visits "$@"
