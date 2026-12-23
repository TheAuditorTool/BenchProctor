#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_vouchers() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  passage="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$passage" in
    "{"*) data="${passage%"${passage##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  part_page=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$part_page" | xmlstarlet sel -t -v '//name' -
}

detail_vouchers "$@"
