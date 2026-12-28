#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_contacts() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=""
  IFS="," read -r -d '' -a text < <(printf '%s' "${user_input}") || true
  for block_record in "${text[@]}"; do data+="${data:+,}${block_record}"; done
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

reconcile_contacts "$@"
