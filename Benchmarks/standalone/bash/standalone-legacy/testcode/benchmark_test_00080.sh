#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_reviews() {
  user_input="$HTTP_COOKIE"
  collect_item() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`collect_item "$user_input"`
  _schema_re='^[a-zA-Z0-9 !#%'\''()+,./:;=@_|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

duplicate_reviews "$@"
