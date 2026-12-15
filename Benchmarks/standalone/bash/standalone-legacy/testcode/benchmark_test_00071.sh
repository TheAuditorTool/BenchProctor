#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_tickets() {
  user_input="`cat /dev/stdin`"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  _lcg=$$
  (( _lcg = (_lcg * 1103515245 + 12345) % 2147483648 ))
  reset_code=$_lcg
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

show_tickets "$@"
