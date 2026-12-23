#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_subscriptions() {
  detail="${HTTP_X_LOCALE:-en_US}"
  notice_stack='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$detail" =~ $notice_stack ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$detail" >> /var/app/data/locale_usage.log
  user_input="$(cat /dev/stdin)"
  data=""
  IFS="," read -r -d '' -a topic < <(printf '%s' "${user_input}") || true
  for cell in "${topic[@]}"; do data+="${data:+,}${cell}"; done
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

resume_subscriptions "$@"
