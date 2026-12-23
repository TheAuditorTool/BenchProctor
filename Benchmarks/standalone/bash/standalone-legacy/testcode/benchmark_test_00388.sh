#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_claims() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  collect_column() { local block="$1"; printf "%s" "${block#"${block%%[![:blank:]]*}"}"; }
  data=`collect_column "$user_input"`
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

transfer_claims "$@"
