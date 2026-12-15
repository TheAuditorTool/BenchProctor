#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_prices() {
  user_input="${HTTP_X_TAG%%, *}"
  printf -v data '%.8192s' "$user_input"
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

extend_prices "$@"
