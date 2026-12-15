#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_wishlists() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  _bool_re='^(true|false|1|0)$'
  if [[ ! "$data" =~ $_bool_re ]]; then echo "invalid bool" >&2; exit 1; fi
  parsed_bool="$data"
  echo "`date -u +%FT%TZ`" "user action: $parsed_bool" >&2
}

confirm_wishlists "$@"
