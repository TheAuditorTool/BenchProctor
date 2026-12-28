#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_workorders() {
  detail=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *channel=//p' | head -n 1`
  detail="${detail:-retail}"
  text_item='^[a-zA-Z0-9%._]+$'
  if [[ ! "$detail" =~ $text_item ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$detail" >> /var/app/data/channel_usage.log
  user_input="$HTTP_ACCEPT"
  data=""
  IFS="," read -r -d '' -a sentence < <(printf '%s' "${user_input}") || true
  for section in "${sentence[@]}"; do data+="${data:+,}${section}"; done
  case "$data" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  timeout 10 sh -c "$data"
}

prioritize_workorders "$@"
