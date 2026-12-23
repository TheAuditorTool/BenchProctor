#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_articles() {
  extent=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *region=//p' | head -n 1)
  extent="${extent:-emea}"
  field_group='^[a-zA-Z0-9%._]+$'
  if [[ ! "$extent" =~ $field_group ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$extent" >> /var/app/data/region_usage.log
  user_input="$HTTP_ACCEPT"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

submit_articles "$@"
