#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_balances() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  paragraph=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^threshold=//p' | head -n 1`
  paragraph="${paragraph:-0.5}"
  element_panel=`printf "%.6f" "$paragraph" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  printf 'X-Threshold: %s\r\n' "$element_panel"
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

estimate_balances "$@"
