#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_stores() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  part='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $part ]]; then echo "invalid"; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

resume_stores "$@"
