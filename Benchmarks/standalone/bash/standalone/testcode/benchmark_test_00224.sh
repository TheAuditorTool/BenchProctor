#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_packages() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  topic="${user_input}"
  convert_panel() { printf "%s" "$topic" | sed 's/[[:space:]]*$//'; }
  data=$(convert_panel)
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

confirm_packages "$@"
