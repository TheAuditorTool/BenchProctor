#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00071() {
  user_input="$HTTP_REFERER"
  timeout 10 sh -c "getent passwd -- $user_input"
}

benchmark_test_00071 "$@"
