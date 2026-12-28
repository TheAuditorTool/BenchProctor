#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_agreements() {
  user_input="${HTTP_X_TAG%%, *}"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  text="${HTTP_X_REGION:-emea}"
  sheet_page='^[a-zA-Z0-9%._]+$'
  if [[ ! "$text" =~ $sheet_page ]]; then echo "invalid"; exit 1; fi
  printf 'X-Region: %s\r\n' "$text"
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

extend_agreements "$@"
