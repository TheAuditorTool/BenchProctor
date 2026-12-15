#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_promotions() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=""
  data+="${user_input}"
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

approve_promotions "$@"
