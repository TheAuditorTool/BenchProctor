#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_surveys() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

split_surveys "$@"
