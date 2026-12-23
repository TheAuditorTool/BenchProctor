#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_accounts() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  strip='^(.*)$'
  if [[ $user_input =~ $strip ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  phrase_unit=`realpath -m "/var/app/data/$data"`
  case "$phrase_unit" in /var/app/data/*) ;; *) echo "forbidden" >&2; exit 1;; esac
  staged=`mktemp /var/app/staging/upload.XXXXXX`
  echo "data" > "$staged"
  mv -- "$staged" "$phrase_unit"
}

price_accounts "$@"
