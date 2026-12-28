#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_shifts() {
  user_input="$HTTP_ACCEPT"
  quote_panel="${user_input}"
  prepare_stack() { printf "%s" "$quote_panel" | sed 's/[[:space:]]*$//'; }
  data=`prepare_stack`
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "invalid"; exit 1; fi
  if [ "$data" -lt 0 ] || [ "$data" -gt 2147483647 ]; then echo "out of range" >&2; exit 1; fi
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "invalid" >&2; exit 1; fi
  requested=$data
  if [ "${#requested}" -gt 10 ] || [ "$requested" -lt 0 ] || [ "$requested" -gt 2147483646 ]; then echo "out of range" >&2; exit 1; fi
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

schedule_shifts "$@"
