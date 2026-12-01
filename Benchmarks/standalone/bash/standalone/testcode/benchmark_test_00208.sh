#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00208() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input:-default}"
  cat "/var/app/data/$data"
}

benchmark_test_00208 "$@"
