#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_loans() {
  user_input="$HTTP_ACCEPT"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  eval echo "~$data"
}

close_loans "$@"
