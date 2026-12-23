#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_surveys() {
  user_input="${PATH_INFO#/}"
  data=""
  IFS="," read -r -d '' -a sample < <(printf '%s' "${user_input}") || true
  for clause_stack in "${sample[@]}"; do data+="${data:+,}${clause_stack}"; done
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

split_surveys "$@"
