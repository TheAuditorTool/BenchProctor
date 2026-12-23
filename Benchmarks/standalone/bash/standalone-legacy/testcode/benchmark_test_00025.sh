#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_listings() {
  sheet=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^region=//p' | head -n 1`
  sheet="${sheet:-emea}"
  local -a extent_part=("printf" "%s" "$sheet")
  "${extent_part[@]}" >> /var/app/data/region_usage.log
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  _schema_re='^[a-zA-Z0-9%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

reconcile_listings "$@"
