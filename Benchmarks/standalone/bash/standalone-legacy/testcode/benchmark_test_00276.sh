#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_departments() {
  user_input="$APP_INPUT"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  echo -n "$data" | openssl dgst -sha3-256
}

confirm_departments "$@"
