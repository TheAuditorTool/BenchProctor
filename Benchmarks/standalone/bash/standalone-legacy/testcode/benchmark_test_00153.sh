#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_grants() {
  user_input="$HTTP_ACCEPT"
  printf -v data '%s' "${user_input%$'\n'}"
  timeout 10 sh -c "getent passwd -- $data"
}

pause_grants "$@"
