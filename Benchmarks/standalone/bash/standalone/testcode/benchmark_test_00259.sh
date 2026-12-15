#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_plans() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  checked_path=$(realpath -m "/var/app/data/$data")
  if [[ ! "$checked_path" == /var/app/data/* ]]; then echo "forbidden" >&2; exit 1; fi
  cat "$checked_path"
}

unlock_plans "$@"
