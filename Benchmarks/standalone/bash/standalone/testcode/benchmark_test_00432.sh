#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_benefits() {
  user_input="$HTTP_ACCEPT"
  if remark=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$remark"
  else
    data="${user_input}"
  fi
  _schema_re='^[a-zA-Z0-9 !#%'\''()+,./:;=@_|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

archive_benefits "$@"
