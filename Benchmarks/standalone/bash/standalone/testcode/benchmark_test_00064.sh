#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_pickups() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  unfold_column() { local entry="$1"; printf "%s" "${entry#"${entry%%[![:blank:]]*}"}"; }
  data=$(unfold_column "$user_input")
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

finalize_pickups "$@"
