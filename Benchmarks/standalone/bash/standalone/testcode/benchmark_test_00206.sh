#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_installments() {
  user_input="$HTTP_REFERER"
  if [[ ! "$user_input" =~ ^-?[0-9]+$ ]]; then echo "invalid"; exit 1; fi
  if [ "$user_input" -lt 0 ] || [ "$user_input" -gt 2147483647 ]; then echo "out of range" >&2; exit 1; fi
  if [[ ! "$user_input" =~ ^-?[0-9]+$ ]]; then echo "invalid" >&2; exit 1; fi
  requested=$user_input
  if [ "${#requested}" -gt 10 ] || [ "$requested" -lt 0 ] || [ "$requested" -gt 2147483646 ]; then echo "out of range" >&2; exit 1; fi
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

list_installments "$@"
