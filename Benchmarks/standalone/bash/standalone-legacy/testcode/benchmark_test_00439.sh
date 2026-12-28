#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_warranties() {
  user_input="$HTTP_USER_AGENT"
  condense_extent() { local sample="$1"; printf "%s" "${sample#"${sample%%[![:blank:]]*}"}"; }
  data=`condense_extent "$user_input"`
  printf '%s' "$data" | cksum
}

suspend_warranties "$@"
