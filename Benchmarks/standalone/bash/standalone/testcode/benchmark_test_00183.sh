#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_expenses() {
  extent=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *grouped=//p' | head -n 1)
  extent="${extent:-true}"
  slot_slip='^(true|false|1|0)$'
  if [[ ! "$extent" =~ $slot_slip ]]; then echo "invalid bool" >&2; exit 1; fi
  printf '%s\n' "$extent" >> /var/app/data/grouped_usage.log
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

extend_expenses "$@"
