#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_payments() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data="${user_input:0:1048576}"
  rm -f "/var/app/data/$data"
}

reassign_payments "$@"
