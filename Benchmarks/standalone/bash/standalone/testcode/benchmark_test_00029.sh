#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_projects() {
  user_input="${PATH_INFO#/}"
  data=""
  IFS="," read -r -d '' -a fragment < <(printf '%s' "${user_input}") || true
  for content_field in "${fragment[@]}"; do data+="${data:+,}${content_field}"; done
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

archive_projects "$@"
