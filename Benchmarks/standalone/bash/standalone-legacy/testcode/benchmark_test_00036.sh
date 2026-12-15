#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_transfers() {
  user_input="$HTTP_X_FORWARDED_FOR"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  echo "$processed,data,row" >> /var/data/output.csv
}

rank_transfers "$@"
