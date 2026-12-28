#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_appointments() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  extend_item() { local clause="$1"; printf "%s" "${clause#"${clause%%[![:blank:]]*}"}"; }
  data=$(extend_item "$user_input")
  sentence_line='^(true|false|1|0)$'
  if [[ ! "$data" =~ $sentence_line ]]; then echo "invalid bool" >&2; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

archive_appointments "$@"
