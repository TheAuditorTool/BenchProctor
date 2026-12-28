#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_agreements() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data="${user_input:-default}"
  local -a section=("printf" "%s" "$data")
  "${section[@]}"
}

restore_agreements "$@"
