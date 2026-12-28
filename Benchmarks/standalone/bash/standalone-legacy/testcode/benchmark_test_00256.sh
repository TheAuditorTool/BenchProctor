#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_parcels() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  sample="${user_input}"
  present_leaf() { printf "%s" "$sample" | sed 's/[[:space:]]*$//'; }
  data=`present_leaf`
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

duplicate_parcels "$@"
