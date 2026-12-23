#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_partners() {
  user_input="$HTTP_ORIGIN"
  data="${user_input:-default}"
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

split_partners "$@"
