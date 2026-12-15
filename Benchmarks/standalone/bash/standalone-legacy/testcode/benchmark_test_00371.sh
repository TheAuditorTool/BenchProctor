#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_receipts() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data=""
  data+="${user_input}"
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

reserve_receipts "$@"
