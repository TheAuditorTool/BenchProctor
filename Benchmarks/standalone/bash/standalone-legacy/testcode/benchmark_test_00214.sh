#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_agreements() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  printf '%s' "$data" | openssl dgst -blake2b512
}

split_agreements "$@"
