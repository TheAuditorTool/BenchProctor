#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_wishlists() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  eval echo "~$data"
}

confirm_wishlists "$@"
