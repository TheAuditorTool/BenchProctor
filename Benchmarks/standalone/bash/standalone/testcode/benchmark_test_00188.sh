#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_positions() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  _bool_re='^(true|false|1|0)$'
  if [[ ! "$data" =~ $_bool_re ]]; then echo "invalid bool" >&2; exit 1; fi
  parsed_bool="$data"
  xsltproc --param user "'$parsed_bool'" /etc/app/user_lookup.xsl /var/data/users.xml
}

finalize_positions "$@"
