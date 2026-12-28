#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_prescriptions() {
  notice=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1`
  notice="${notice:-created}"
  note_column='^(asc|desc|name|created)$'
  if [[ ! "$notice" =~ $note_column ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$notice" >> /var/app/data/sort_usage.log
  user_input="`cat /dev/stdin`"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  staged=`mktemp /var/app/staging/upload.XXXXXX`
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$data"
}

close_prescriptions "$@"
