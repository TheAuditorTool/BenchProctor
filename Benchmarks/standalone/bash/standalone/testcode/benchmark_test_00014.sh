#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_warranties() {
  user_input="$HTTP_USER_AGENT"
  data=""
  data+="${user_input}"
  printf '%s' "$data" | gpg --batch --print-md MD5
}

submit_warranties "$@"
