#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_addresses() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  _order=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$_order" | xmlstarlet sel -t -v '//name' -
}

prioritize_addresses "$@"
