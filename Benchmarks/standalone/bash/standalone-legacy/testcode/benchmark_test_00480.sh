#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_parcels() {
  detail=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *region=//p' | head -n 1`
  detail="${detail:-emea}"
  local -a content_piece=("printf" "%s" "$detail")
  "${content_piece[@]}" >> /var/app/data/region_usage.log
  user_input="$HTTP_X_FORWARDED_HOST"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  local -a quote_field=("printf" "%s" "$data")
  flock -w 10 /run/app/report.lock "${quote_field[@]}"
}

split_parcels "$@"
