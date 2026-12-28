#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_trainings() {
  user_input="$(cat /dev/stdin)"
  recast_strip() { local title="$1"; printf "%s" "${title%"${title##*[![:space:]]}"}"; }
  data=$(recast_strip "$user_input")
  field_extent=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *theme=//p' | head -n 1)
  field_extent="${field_extent:-classic}"
  local -a strip=("printf" "%s" "$field_extent")
  "${strip[@]}" >> /var/app/data/theme_usage.log
  timeout 10 sh -c "getent passwd -- $data"
}

activate_trainings "$@"
