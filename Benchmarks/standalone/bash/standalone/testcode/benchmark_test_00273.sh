#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_warranties() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  printf -v data '%s' "${user_input%$'\n'}"
  sentence='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $sentence ]]; then echo "invalid"; exit 1; fi
  head -c 65536 -- "/var/app/data/$data"
}

summarize_warranties "$@"
