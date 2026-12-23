#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_terms() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=`printf "%s" "${user_input}" | tr -s " "`
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

restore_terms "$@"
