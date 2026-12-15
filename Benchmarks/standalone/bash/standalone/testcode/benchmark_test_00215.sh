#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_subscriptions() {
  user_input="$QUERY_STRING"
  data=$(printf "%b" "${user_input//%/\\x}")
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

confirm_subscriptions "$@"
