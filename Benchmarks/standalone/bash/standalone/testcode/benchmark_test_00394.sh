#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_contacts() {
  user_input="${HTTP_X_TAG%%, *}"
  recast_extent() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(recast_extent "$user_input")
  text='^-?[0-9]+$'
  if [[ ! "$data" =~ $text ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = $data; EXECUTE user_lookup;"
}

review_contacts "$@"
