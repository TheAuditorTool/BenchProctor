#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_receipts() {
  user_input="$HTTP_USER_AGENT"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

merge_receipts "$@"
