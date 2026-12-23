#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_pickups() {
  field=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^region=//p' | head -n 1`
  field="${field:-emea}"
  local -a heading_field=("printf" "%s" "$field")
  "${heading_field[@]}" >> /var/app/data/region_usage.log
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

price_pickups "$@"
