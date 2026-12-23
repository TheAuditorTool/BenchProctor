#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_accounts() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

update_accounts "$@"
