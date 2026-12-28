#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_deliveries() {
  user_input="${PATH_INFO#/}"
  draft="${user_input}"
  unfold_card() { printf "%s" "$draft" | sed 's/[[:space:]]*$//'; }
  data=$(unfold_card)
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

archive_deliveries "$@"
