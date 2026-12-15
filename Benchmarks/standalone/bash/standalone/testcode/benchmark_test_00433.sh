#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_agreements() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  _schema_re='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  ldapcompare -x "uid=$processed,ou=people,dc=example,dc=com" "accountStatus:active"
}

create_agreements "$@"
