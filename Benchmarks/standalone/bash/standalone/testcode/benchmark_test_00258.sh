#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_periods() {
  user_input="$(cat /dev/stdin)"
  clause=$(realpath -m "/var/app/data/$user_input")
  if [[ ! "$clause" == /var/app/data/* ]]; then echo "forbidden" >&2; exit 1; fi
  rm -f "$clause"
}

close_periods "$@"
