#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_suppliers() {
  user_input="${HTTP_X_TAG%%, *}"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  _schema_re='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  staged=$(mktemp /var/app/staging/upload.XXXXXX)
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$processed"
}

cancel_suppliers "$@"
