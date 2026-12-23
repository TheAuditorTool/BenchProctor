#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_pledges() {
  user_input="$HTTP_COOKIE"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

extend_pledges "$@"
