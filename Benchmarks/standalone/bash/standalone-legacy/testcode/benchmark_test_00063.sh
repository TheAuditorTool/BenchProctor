#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_units() {
  user_input="${PATH_INFO#/}"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  sample='^(true|false|1|0)$'
  if [[ ! "$data" =~ $sample ]]; then echo "invalid bool" >&2; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

confirm_units "$@"
