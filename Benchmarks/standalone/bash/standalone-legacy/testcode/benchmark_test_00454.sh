#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_shifts() {
  fragment=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^locale=//p' | head -n 1`
  fragment="${fragment:-en_US}"
  local -a subject_slip=("echo" "$fragment")
  "${subject_slip[@]}" >> /var/app/data/locale_usage.log
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

close_shifts "$@"
