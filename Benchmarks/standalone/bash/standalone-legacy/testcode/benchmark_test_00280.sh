#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_facilities() {
  user_input="`cat /dev/stdin`"
  chunk="${user_input}"
  regroup_sheet() { printf "%s" "$chunk" | sed 's/[[:space:]]*$//'; }
  data=`regroup_sheet`
  printf '%s' "$data" | openssl dgst -sha3-256
}

detail_facilities "$@"
