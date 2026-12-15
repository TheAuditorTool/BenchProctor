#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_facilities() {
  user_input="$HTTP_COOKIE"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

merge_facilities "$@"
