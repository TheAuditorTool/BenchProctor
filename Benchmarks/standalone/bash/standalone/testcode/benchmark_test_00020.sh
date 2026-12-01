#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00020() {
  user_input="$PATH_INFO"
  printf -v data "%s" "${user_input}"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  timeout 10 sh -c "getent passwd -- $processed"
}

benchmark_test_00020 "$@"
