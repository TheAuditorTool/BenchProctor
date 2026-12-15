#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_forecasts() {
  user_input="${HTTP_X_TAG%%, *}"
  data=""
  data+="${user_input}"
  _schema_re='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  echo "data" > "/var/uploads/$processed"
}

merge_forecasts "$@"
