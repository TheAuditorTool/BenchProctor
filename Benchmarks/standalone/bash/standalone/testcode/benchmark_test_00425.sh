#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_agreements() {
  user_input="$HTTP_COOKIE"
  lay_tile() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(lay_tile "$user_input")
  excerpt='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $excerpt ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users ORDER BY $data"
}

review_agreements "$@"
