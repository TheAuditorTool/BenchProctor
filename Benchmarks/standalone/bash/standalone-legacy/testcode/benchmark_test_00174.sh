#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_bids() {
  user_input="$HTTP_COOKIE"
  condense_panel() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`condense_panel "$user_input"`
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

activate_bids "$@"
