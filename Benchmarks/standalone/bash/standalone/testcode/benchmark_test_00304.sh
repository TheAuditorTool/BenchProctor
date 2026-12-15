#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_shipments() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  _val="$data"; _seg=""
  for ((_i = 0; _i < ${#_val}; _i++)); do
    _c=${_val:_i:1}
    case "$_c" in [a-zA-Z0-9.~_-]) _seg+="$_c";; *) printf -v _hex '%%%02X' "'$_c"; _seg+="$_hex";; esac
  done
  target_url="https://cdn.example.com/catalog/$_seg"
  wget -q -O - -T 10 --max-redirect=0 -- "$target_url"
}

duplicate_shipments "$@"
