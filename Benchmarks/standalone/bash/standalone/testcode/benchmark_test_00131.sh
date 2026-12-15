#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_assets() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  _order=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$_order" | xmlstarlet sel -t -v '//name' -
}

rate_assets "$@"
