#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_terms() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data="${user_input:-default}"
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

reopen_terms "$@"
