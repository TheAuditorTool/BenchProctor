#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_shipments() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  echo "$data" | xmllint --noent --nonet --xpath 'string(//name)' - 2>/dev/null
}

assign_shipments "$@"
