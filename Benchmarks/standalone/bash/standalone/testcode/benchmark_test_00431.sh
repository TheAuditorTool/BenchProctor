#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_periods() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  staged=$(mktemp /var/app/staging/upload.XXXXXX)
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$user_input"
}

reopen_periods "$@"
