#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_milestones() {
  user_input="$HTTP_COOKIE"
  recast_part() { local strip="$1"; printf "%s" "${strip#"${strip%%[![:blank:]]*}"}"; }
  data=$(recast_part "$user_input")
  _schema_re='^[a-zA-Z0-9 "$%&'\''()./;_`|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  eval echo "~$data"
}

reserve_milestones "$@"
