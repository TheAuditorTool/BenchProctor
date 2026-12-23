#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_jobs() {
  user_input="$HTTP_COOKIE"
  arrange_slip() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(arrange_slip "$user_input")
  excerpt='^[a-zA-Z0-9 #'\''.;=_-]+$'
  if [[ ! "$data" =~ $excerpt ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

review_jobs "$@"
