#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_invoices() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

notify_invoices "$@"
