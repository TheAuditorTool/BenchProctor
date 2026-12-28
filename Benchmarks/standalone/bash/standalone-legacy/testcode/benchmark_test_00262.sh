#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_pledges() {
  user_input="$HTTP_ACCEPT"
  printf -v data '%s' "${user_input%$'\n'}"
  echo -n "$data" | md5sum
}

close_pledges "$@"
