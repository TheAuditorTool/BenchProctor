#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00174() {
  user_input="$HTTP_X_FORWARDED_FOR"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  printf '%s' "$data" | openssl dgst -sha3-256
}

benchmark_test_00174 "$@"
