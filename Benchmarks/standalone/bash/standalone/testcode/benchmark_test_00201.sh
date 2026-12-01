#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00201() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  curl -s --max-time 10 -- "$user_input"
}

benchmark_test_00201 "$@"
