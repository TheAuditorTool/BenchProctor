#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00185() {
  user_input="$QUERY_STRING"
  data="${user_input:-default}"
  timeout 10 sh -c "getent passwd -- $data"
}

benchmark_test_00185 "$@"
