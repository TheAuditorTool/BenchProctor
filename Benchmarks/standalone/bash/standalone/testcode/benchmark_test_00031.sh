#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_patients() {
  note="${HTTP_X_ZOOM:-1.5}"
  notice_column=$(printf "%.6f" "$note" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  printf '%s\n' "$notice_column" >> /var/app/data/zoom_usage.log
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data=""
  IFS="," read -r -d '' -a posting < <(printf '%s' "${user_input}") || true
  for strip in "${posting[@]}"; do data+="${data:+,}${strip}"; done
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

plan_patients "$@"
