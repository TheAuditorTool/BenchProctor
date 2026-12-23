#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_teams() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  regroup_leaf() { local segment="$1"; printf "%s" "${segment#"${segment%%[![:blank:]]*}"}"; }
  data=`regroup_leaf "$user_input"`
  extent_sheet=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  printf 'user action: %s\n' "$extent_sheet" | tee -a /var/app/data/audit.log > /dev/null
}

review_teams "$@"
