#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_memberships() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input:0:1048576}"
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

submit_memberships "$@"
