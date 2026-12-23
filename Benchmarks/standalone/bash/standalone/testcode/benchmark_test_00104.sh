#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_fulfillments() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(normalize "$user_input")
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

list_fulfillments "$@"
