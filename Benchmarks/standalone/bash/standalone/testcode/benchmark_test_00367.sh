#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_grants() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  data="${user_input:-default}"
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

finalize_grants "$@"
