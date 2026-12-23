#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_proposals() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data="${user_input:0:1048576}"
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

batch_proposals "$@"
