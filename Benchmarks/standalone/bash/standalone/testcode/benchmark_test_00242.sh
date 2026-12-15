#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_payouts() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input//$'\t'/ }"
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

detail_payouts "$@"
