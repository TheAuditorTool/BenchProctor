#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_payouts() {
  card="${HTTP_X_REFERENCE:-n/a}"
  summary_group="$card"
  case "$summary_group" in [=+@-]*|$'\t'*|$'\r'*) summary_group="'$summary_group";; esac
  summary_group=${summary_group//'"'/'""'}
  printf '"%s",submitted\n' "$summary_group" >> /var/data/reference_history.csv
  user_input="$HTTP_COOKIE"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

reschedule_payouts "$@"
