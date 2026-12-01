#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00101() {
  user_input="$1"
  mapfile -t _mapped < <(printf "%s\n" "${user_input}")
  data="${_mapped[0]}"
  _schema_re='^[a-zA-Z0-9%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  eval echo "~$processed"
}

benchmark_test_00101 "$@"
