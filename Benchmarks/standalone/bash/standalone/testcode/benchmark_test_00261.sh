#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_bookings() {
  user_input="$HTTP_USER_AGENT"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(normalize "$user_input")
  _schema_re='^[a-zA-Z0-9 "$%&'\''()./;_`|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

merge_bookings "$@"
