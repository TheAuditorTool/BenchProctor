#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_devices() {
  segment=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^region=//p' | head -n 1)
  segment="${segment:-emea}"
  subject_group='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$segment" =~ $subject_group ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$segment" >> /var/app/data/region_usage.log
  user_input="$HTTP_X_FORWARDED_FOR"
  tidy_panel() { local chunk="$1"; printf "%s" "${chunk#"${chunk%%[![:blank:]]*}"}"; }
  data=$(tidy_panel "$user_input")
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

plan_devices "$@"
