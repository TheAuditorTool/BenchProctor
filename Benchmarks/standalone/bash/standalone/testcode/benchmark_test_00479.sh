#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_discounts() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=""
  IFS="," read -r -d '' -a text < <(printf '%s' "${user_input}") || true
  for page_block in "${text[@]}"; do data+="${data:+,}${page_block}"; done
  text_part='^(true|false|1|0)$'
  if [[ ! "$data" =~ $text_part ]]; then echo "invalid bool" >&2; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

split_discounts "$@"
