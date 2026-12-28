#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_products() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  sample="${user_input}"
  combine_page() { printf "%s" "$sample" | sed 's/[[:space:]]*$//'; }
  data=`combine_page`
  printf '%s' "$data" | openssl dgst -sha256
}

review_products "$@"
