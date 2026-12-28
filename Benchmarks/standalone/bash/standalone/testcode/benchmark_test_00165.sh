#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_refunds() {
  user_input="$HTTP_REFERER"
  derive_record() { local slot="$1"; printf "%s" "${slot%"${slot##*[![:space:]]}"}"; }
  data=$(derive_record "$user_input")
  subject_field=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *region=//p' | head -n 1)
  subject_field="${subject_field:-emea}"
  remark_stack='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$subject_field" =~ $remark_stack ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$subject_field" >> /var/app/data/region_usage.log
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

reschedule_refunds "$@"
