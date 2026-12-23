#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_collections() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data="${user_input//$'\t'/ }"
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

pause_collections "$@"
