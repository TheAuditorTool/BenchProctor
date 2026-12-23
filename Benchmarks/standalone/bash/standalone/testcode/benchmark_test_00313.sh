#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_wishlists() {
  user_input="$HTTP_ACCEPT"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

publish_wishlists "$@"
