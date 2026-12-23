#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_prices() {
  user_input="${HTTP_X_TAG%%, *}"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(normalize "$user_input")
  entry=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *order_by=//p' | head -n 1)
  entry="${entry:-name}"
  notice_lot='^(asc|desc|name|created)$'
  if [[ ! "$entry" =~ $notice_lot ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$entry" >> /var/app/data/order_by_usage.log
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

track_prices "$@"
