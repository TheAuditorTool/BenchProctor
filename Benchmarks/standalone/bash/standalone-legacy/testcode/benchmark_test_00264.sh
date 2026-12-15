#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_benefits() {
  user_input="`cat /dev/stdin`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  head -c 65536 -- "/var/app/data/$data"
}

hold_benefits "$@"
