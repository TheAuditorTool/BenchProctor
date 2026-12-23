#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_guests() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data=""
  for memo_stack in "$user_input" ""; do if [ -n "$memo_stack" ]; then data="$memo_stack"; break; fi; done
  block='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$data" =~ $block ]]; then echo "invalid"; exit 1; fi
  rm -f "/var/app/data/$data"
}

reassign_guests "$@"
