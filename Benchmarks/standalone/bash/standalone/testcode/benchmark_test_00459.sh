#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_facilities() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  data=""
  IFS="," read -r -d '' -a note < <(printf '%s' "${user_input}") || true
  for piece_tile in "${note[@]}"; do data+="${data:+,}${piece_tile}"; done
  printf '%s' "$data" | sha256sum
}

finalize_facilities "$@"
