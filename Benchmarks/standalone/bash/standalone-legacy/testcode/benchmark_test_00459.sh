#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_memberships() {
  user_input="${PATH_INFO#/}"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  tile="$data"
  case "$tile" in [=+@-]*|$'\t'*|$'\r'*) tile="'$tile";; esac
  tile=${tile//'"'/'""'}
  printf '"%s","data"\n' "$tile" >> /var/data/output.csv
}

hold_memberships "$@"
