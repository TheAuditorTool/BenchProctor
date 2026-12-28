#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_discounts() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  regroup_strip() { local topic="$1"; printf "%s" "${topic#"${topic%%[![:blank:]]*}"}"; }
  data=`regroup_strip "$user_input"`
  summary_entry="$data"
  case "$summary_entry" in [=+@-]*|$'\t'*|$'\r'*) summary_entry="'$summary_entry";; esac
  jq -rn --arg name "$summary_entry" '[$name, "active"] | @csv' >> /var/data/output.csv
}

lock_discounts "$@"
