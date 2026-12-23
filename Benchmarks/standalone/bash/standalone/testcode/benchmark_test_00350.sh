#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_clinics() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  recast_leaf() { local posting="$1"; printf "%s" "${posting%"${posting##*[![:space:]]}"}"; }
  data=$(recast_leaf "$user_input")
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

restore_clinics "$@"
