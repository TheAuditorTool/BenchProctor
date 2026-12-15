#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_partners() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  printf -v data '%.8192s' "$user_input"
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

restore_partners "$@"
