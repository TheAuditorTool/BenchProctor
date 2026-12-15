#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_carriers() {
  user_input="$REQUEST_URI"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

suspend_carriers "$@"
