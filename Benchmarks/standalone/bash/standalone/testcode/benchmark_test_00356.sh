#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_balances() {
  user_input="$APP_INPUT"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $processed"
}

reopen_balances "$@"
