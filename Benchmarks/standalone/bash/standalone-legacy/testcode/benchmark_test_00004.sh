#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_departments() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  echo "$data" | xmllint --nonet --xpath 'string(//name)' - 2>/dev/null
}

resume_departments "$@"
