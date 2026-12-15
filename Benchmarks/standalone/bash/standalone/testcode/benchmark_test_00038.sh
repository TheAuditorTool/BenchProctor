#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_shifts() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  printf '%s' "$data" | gpg --batch --print-md SHA512
}

list_shifts "$@"
