#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_installments() {
  cell_slip=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^locale=//p' | head -n 1`
  cell_slip="${cell_slip:-en_US}"
  local -a record_item=("echo" "$cell_slip")
  "${record_item[@]}" >> /var/app/data/locale_usage.log
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

extend_installments "$@"
