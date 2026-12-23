#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_transfers() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data="${user_input//$'\t'/ }"
  _schema_re='^[a-zA-Z0-9 !#%'\''()+,./:;=@_|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "$data,data,row" >> /var/data/output.csv
}

merge_transfers "$@"
