#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00185() {
  user_input="$PATH_INFO"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  timeout 10 sh -c "getent passwd -- $data"
}

benchmark_test_00185 "$@"
