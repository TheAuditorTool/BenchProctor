#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00207() {
  user_input="$HTTP_REFERER"
  data="${user_input:-default}"
  timeout 10 sh -c "getent passwd -- $data"
}

benchmark_test_00207 "$@"
