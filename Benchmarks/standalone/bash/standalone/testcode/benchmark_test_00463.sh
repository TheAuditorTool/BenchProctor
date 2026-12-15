#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_benefits() {
  user_input="$HTTP_ACCEPT"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(normalize "$user_input")
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  cat "/var/app/data/$processed"
}

notify_benefits "$@"
