#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_venues() {
  user_input="${PATH_INFO#/}"
  printf -v data '%.8192s' "$user_input"
  _schema_re='^[a-zA-Z0-9 !#%'\''()+,./:;=@_|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

rate_venues "$@"
