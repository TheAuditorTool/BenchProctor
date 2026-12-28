#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_payments() {
  user_input="$HTTP_ORIGIN"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

activate_payments "$@"
