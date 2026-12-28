#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_itineraries() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

submit_itineraries "$@"
