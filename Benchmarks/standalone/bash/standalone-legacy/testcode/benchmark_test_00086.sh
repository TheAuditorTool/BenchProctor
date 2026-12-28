#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_packages() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  resolve_tile() { local strip="$1"; printf "%s" "${strip#"${strip%%[![:blank:]]*}"}"; }
  data=`resolve_tile "$user_input"`
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

transfer_packages "$@"
