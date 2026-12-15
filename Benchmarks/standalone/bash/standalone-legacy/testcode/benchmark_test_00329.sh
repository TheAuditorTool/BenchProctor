#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_parcels() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input:-default}"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  timeout 10 sh -c "getent passwd -- $processed"
}

merge_parcels "$@"
