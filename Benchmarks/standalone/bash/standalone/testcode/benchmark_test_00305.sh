#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_contracts() {
  user_input="$HTTP_X_FORWARDED_FOR"
  printf -v data '%s' "${user_input%$'\n'}"
  rm -f "/var/app/data/$data"
}

cancel_contracts "$@"
