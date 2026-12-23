#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_plans() {
  row="${HTTP_X_THEME:-classic}"
  local -a panel_column=("printf" "%s" "$row")
  "${panel_column[@]}" >> /var/app/data/theme_usage.log
  user_input="$HTTP_ACCEPT"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

activate_plans "$@"
