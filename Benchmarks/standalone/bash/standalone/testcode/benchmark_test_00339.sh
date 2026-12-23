#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_forecasts() {
  user_input="$HTTP_REFERER"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  _schema_re='^[a-zA-Z0-9 "$%&'\''()./;_`|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  eval echo "~$data"
}

rate_forecasts "$@"
