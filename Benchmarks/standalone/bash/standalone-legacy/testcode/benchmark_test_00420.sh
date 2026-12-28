#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_fleets() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  excerpt='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$user_input" =~ $excerpt ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$user_input"
}

summarize_fleets "$@"
