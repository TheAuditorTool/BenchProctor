#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_installments() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  printf -v data '%s' "${user_input%$'\n'}"
  extent_page=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$extent_page" | xmlstarlet sel -t -v '//name' -
}

activate_installments "$@"
