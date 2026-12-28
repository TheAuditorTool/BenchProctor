#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_tasks() {
  paragraph="${HTTP_X_REGION:-emea}"
  detail_column='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$paragraph" =~ $detail_column ]]; then echo "invalid"; exit 1; fi
  printf 'X-Region: %s\r\n' "$paragraph"
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  for note in "$user_input" ""; do if [ -n "$note" ]; then data="$note"; break; fi; done
  cp -- "/var/app/data/$data" /var/app/outbox/
}

prioritize_tasks "$@"
