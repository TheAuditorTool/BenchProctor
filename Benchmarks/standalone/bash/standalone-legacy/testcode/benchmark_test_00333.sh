#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_warehouses() {
  user_input="$QUERY_STRING"
  data="${user_input//$'\t'/ }"
  content=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *profile=//p' | head -n 1`
  content="${content:-config.json}"
  text_sheet=`realpath -m "/var/app/data/$content"`
  case "$text_sheet" in /var/app/data/*) ;; *) echo "forbidden" >&2; exit 1;; esac
  cp -- "$text_sheet" /var/app/run/profile.txt
  chunk_entry='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$data" =~ $chunk_entry ]]; then echo "invalid"; exit 1; fi
  rm -f "/var/app/data/$data"
}

reschedule_warehouses "$@"
