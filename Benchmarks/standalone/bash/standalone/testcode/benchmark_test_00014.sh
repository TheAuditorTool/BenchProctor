#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_clinics() {
  user_input="${HTTP_X_TAG%%, *}"
  if detail=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$detail"
  else
    data="${user_input}"
  fi
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "$data,data,row" >> /var/data/output.csv
}

split_clinics "$@"
