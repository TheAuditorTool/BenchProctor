#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_articles() {
  detail=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *channel=//p' | head -n 1`
  detail="${detail:-retail}"
  remark_record='^[a-zA-Z0-9%._]+$'
  if [[ ! "$detail" =~ $remark_record ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$detail" >> /var/app/data/channel_usage.log
  user_input="$HTTP_ACCEPT"
  data=""
  IFS="," read -r -d '' -a sentence < <(printf '%s' "${user_input}") || true
  for segment in "${sentence[@]}"; do data+="${data:+,}${segment}"; done
  timeout 10 sh -c "getent passwd -- $data"
}

reopen_articles "$@"
