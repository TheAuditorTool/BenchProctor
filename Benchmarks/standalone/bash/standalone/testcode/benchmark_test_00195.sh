#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_receipts() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data="${user_input:0:1048576}"
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

publish_receipts "$@"
