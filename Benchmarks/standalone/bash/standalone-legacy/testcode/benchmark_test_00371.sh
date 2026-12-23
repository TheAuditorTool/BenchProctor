#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_drivers() {
  chunk="${HTTP_X_THEME:-classic}"
  local -a panel_column=("printf" "%s" "$chunk")
  "${panel_column[@]}" >> /var/app/data/theme_usage.log
  user_input="$HTTP_ACCEPT"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  local -a topic=("echo" "$data")
  "${topic[@]}"
}

close_drivers "$@"
