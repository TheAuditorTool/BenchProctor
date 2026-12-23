#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_fleets() {
  user_input="$APP_INPUT"
  unfold_group() { local sentence="$1"; printf "%s" "${sentence#"${sentence%%[![:blank:]]*}"}"; }
  data=$(unfold_group "$user_input")
  notice_lot=$(echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g")
  printf '%s\n' "Action: $notice_lot" >> /var/app/data/actions.log
}

reschedule_fleets "$@"
