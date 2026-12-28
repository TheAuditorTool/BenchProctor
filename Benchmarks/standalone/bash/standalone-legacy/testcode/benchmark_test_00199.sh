#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_pickups() {
  user_input="$QUERY_STRING"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  _schema_re='^[a-zA-Z0-9 "$%&'\''()./;_`|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

lock_pickups "$@"
