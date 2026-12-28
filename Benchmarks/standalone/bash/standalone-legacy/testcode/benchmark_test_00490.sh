#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_itineraries() {
  user_input="${PATH_INFO#/}"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _schema_re='^[a-zA-Z0-9 !#%'\''()+,./:;=@_|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "$data,data,row" >> /var/data/output.csv
}

split_itineraries "$@"
