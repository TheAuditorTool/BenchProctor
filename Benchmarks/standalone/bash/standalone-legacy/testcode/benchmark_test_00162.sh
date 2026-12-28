#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_campaigns() {
  notice="${HTTP_X_REGION:-emea}"
  column_card='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$notice" =~ $column_card ]]; then echo "invalid"; exit 1; fi
  printf 'X-Region: %s\r\n' "$notice"
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  for segment_slip in "$user_input" ""; do if [ -n "$segment_slip" ]; then data="$segment_slip"; break; fi; done
  row_leaf=`realpath -m "/var/app/data/$data"`
  case "$row_leaf" in /var/app/data/*) ;; *) echo "forbidden" >&2; exit 1;; esac
  cp -- "$row_leaf" /var/app/outbox/
}

update_campaigns "$@"
