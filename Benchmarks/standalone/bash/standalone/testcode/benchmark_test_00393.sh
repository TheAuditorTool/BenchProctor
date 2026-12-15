#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_memberships() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(normalize "$user_input")
  _schema_re='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  printf 'user action: %s\n' "$processed" | tee -a /var/app/data/audit.log > /dev/null
}

list_memberships "$@"
