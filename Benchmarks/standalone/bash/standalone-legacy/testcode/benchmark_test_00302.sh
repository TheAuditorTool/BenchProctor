#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_terms() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  printf -v data '%.8192s' "$user_input"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  echo "`date -u +%FT%TZ`" "user action: $processed" >&2
}

finalize_terms "$@"
