#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_vendors() {
  note=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^profile=//p' | head -n 1`
  note="${note:-config.json}"
  section_row=`realpath -m "/var/app/data/$note"`
  case "$section_row" in /var/app/data/*) ;; *) echo "forbidden"; exit 1;; esac
  wc -c < "$section_row" >> /var/app/data/profile_usage.log
  user_input="`cat /dev/stdin`"
  if text=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$text"
  else
    data="${user_input}"
  fi
  cat "/var/app/data/$data"
}

track_vendors "$@"
