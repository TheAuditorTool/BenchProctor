#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_wishlists() {
  user_input="${HTTP_X_TAG%%, *}"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  strip=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^order_by=//p' | head -n 1`
  strip="${strip:-name}"
  phrase_slip='^(asc|desc|name|created)$'
  if [[ ! "$strip" =~ $phrase_slip ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "order_by=$strip"
  eval echo "~$data"
}

finalize_wishlists "$@"
