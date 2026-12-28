#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_plans() {
  user_input="$HTTP_USER_AGENT"
  present_card() { local section="$1"; printf "%s" "${section#"${section%%[![:blank:]]*}"}"; }
  data=`present_card "$user_input"`
  printf '%s' "$data" | b2sum
}

activate_plans "$@"
