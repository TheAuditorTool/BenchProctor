#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_shipments() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  data="${user_input:-default}"
  page="$data"; remark_block=""
  for ((sentence = 0; sentence < ${#page}; sentence++)); do
    chunk_tile=${page:sentence:1}
    case "$chunk_tile" in [a-zA-Z0-9.~_-]) remark_block+="$chunk_tile";; *) printf -v section_unit '%%%02X' "'$chunk_tile"; remark_block+="$section_unit";; esac
  done
  quote_extent="https://cdn.example.com/catalog/$remark_block"
  curl -s --max-time 10 -- "$quote_extent"
}

lock_shipments "$@"
