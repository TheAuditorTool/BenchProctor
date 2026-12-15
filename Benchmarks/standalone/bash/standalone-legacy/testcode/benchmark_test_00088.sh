#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_devices() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  echo "$processed,data,row" >> /var/data/output.csv
}

price_devices "$@"
