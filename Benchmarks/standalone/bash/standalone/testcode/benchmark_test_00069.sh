#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_installments() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

approve_installments "$@"
