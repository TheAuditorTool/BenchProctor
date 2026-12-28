#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_teams() {
  user_input="$HTTP_X_FORWARDED_HOST"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  _schema_re='^[a-zA-Z0-9 "$%&'\''()./;_`|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

publish_teams "$@"
