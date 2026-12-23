#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_carriers() {
  caption=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^region=//p' | head -n 1)
  caption="${caption:-emea}"
  draft_record='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$caption" =~ $draft_record ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$caption" >> /var/app/data/region_usage.log
  user_input="$HTTP_X_FORWARDED_FOR"
  restate_field() { local card="$1"; printf "%s" "${card#"${card%%[![:blank:]]*}"}"; }
  data=$(restate_field "$user_input")
  extent='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $extent ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

settle_carriers "$@"
