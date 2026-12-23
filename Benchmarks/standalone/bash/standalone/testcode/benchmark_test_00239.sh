#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_reviews() {
  user_input="${HTTP_X_TAG%%, *}"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(normalize "$user_input")
  phrase=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *order_by=//p' | head -n 1)
  phrase="${phrase:-name}"
  strip_batch='^(asc|desc|name|created)$'
  if [[ ! "$phrase" =~ $strip_batch ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$phrase" >> /var/app/data/order_by_usage.log
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

pin_reviews "$@"
