#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_invoices() {
  user_input="$HTTP_ORIGIN"
  data="${user_input:-default}"
  entry='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $entry ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

confirm_invoices "$@"
