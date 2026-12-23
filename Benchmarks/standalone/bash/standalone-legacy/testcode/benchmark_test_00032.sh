#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_payouts() {
  text=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^profile=//p' | head -n 1`
  text="${text:-config.json}"
  subject_lot=`realpath -m "/var/app/data/$text"`
  case "$subject_lot" in /var/app/data/*) ;; *) echo "forbidden"; exit 1;; esac
  wc -c < "$subject_lot" >> /var/app/data/profile_usage.log
  user_input="`cat /dev/stdin`"
  if extent=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$extent"
  else
    data="${user_input}"
  fi
  strip='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $strip ]]; then echo "invalid"; exit 1; fi
  cat "/var/app/data/$data"
}

plan_payouts "$@"
