#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_contracts() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(normalize "$user_input")
  checked_path="/var/app/data/$(basename -- "$data")"
  cat "$checked_path"
}

create_contracts "$@"
