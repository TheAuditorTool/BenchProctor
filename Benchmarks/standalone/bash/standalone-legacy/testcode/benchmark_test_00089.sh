#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_dispatches() {
  user_input="${PATH_INFO#/}"
  data=`printf "%b" "${user_input//%/\\\x}"`
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

finalize_dispatches "$@"
