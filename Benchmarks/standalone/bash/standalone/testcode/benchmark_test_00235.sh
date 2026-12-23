#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_batches() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  unfold_column() { local excerpt="$1"; printf "%s" "${excerpt%"${excerpt##*[![:space:]]}"}"; }
  data=$(unfold_column "$user_input")
  printf '%s' "$data" | cksum
}

split_batches "$@"
