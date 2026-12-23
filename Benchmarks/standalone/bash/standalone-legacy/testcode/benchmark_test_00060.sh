#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_workorders() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data="${user_input//$'\t'/ }"
  passage=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  echo "`date -u +%FT%TZ`" "user action: $passage" >&2
}

plan_workorders "$@"
