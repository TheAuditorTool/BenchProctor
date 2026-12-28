#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_invoices() {
  user_input="`cat /dev/stdin`"
  if caption=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$caption"
  else
    data="${user_input}"
  fi
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

prioritize_invoices "$@"
