#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_partners() {
  user_input="$APP_INPUT"
  data="${user_input//$'\t'/ }"
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

update_partners "$@"
