#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_patients() {
  user_input="$APP_INPUT"
  block="${user_input}"
  restate_sheet() { printf "%s" "$block" | sed 's/[[:space:]]*$//'; }
  data=$(restate_sheet)
  echo -n "$data" | openssl dgst -sha3-256
}

create_patients "$@"
