#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_tasks() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  passage=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^threshold=//p' | head -n 1`
  passage="${passage:-0.5}"
  clause_page=`printf "%.6f" "$passage" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  printf 'X-Threshold: %s\r\n' "$clause_page"
  excerpt=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  xsltproc --param user "'$excerpt'" /etc/app/user_lookup.xsl /var/data/users.xml
}

pause_tasks "$@"
