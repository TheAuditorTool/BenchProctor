#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_vouchers() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

tally_vouchers "$@"
