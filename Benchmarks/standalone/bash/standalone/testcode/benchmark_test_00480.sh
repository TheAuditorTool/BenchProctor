#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_assets() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  convert_strip() { local posting="$1"; printf "%s" "${posting#"${posting%%[![:blank:]]*}"}"; }
  data=$(convert_strip "$user_input")
  outline_unit=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$outline_unit" | xmlstarlet sel -t -v '//name' -
}

reserve_assets "$@"
