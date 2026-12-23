#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_agreements() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=`printf "%s" "${user_input}" | tr -s " "`
  printf '%s' "$data" | gpg --batch --print-md MD5
}

reassign_agreements "$@"
