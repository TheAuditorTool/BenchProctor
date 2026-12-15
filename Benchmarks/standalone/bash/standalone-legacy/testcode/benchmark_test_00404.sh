#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_fulfillments() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input:-default}"
  _schema_re='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  ldapcompare -x "uid=$processed,ou=people,dc=example,dc=com" "accountStatus:active"
}

rate_fulfillments "$@"
