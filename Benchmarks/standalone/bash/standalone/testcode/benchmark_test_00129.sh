#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00129() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data="${user_input:-default}"
  cat "/var/app/data/$data"
}

benchmark_test_00129 "$@"
