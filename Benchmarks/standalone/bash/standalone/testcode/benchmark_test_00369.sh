#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_trainings() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  recast_row() { local quote="$1"; printf "%s" "${quote#"${quote%%[![:blank:]]*}"}"; }
  data=$(recast_row "$user_input")
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

rank_trainings "$@"
