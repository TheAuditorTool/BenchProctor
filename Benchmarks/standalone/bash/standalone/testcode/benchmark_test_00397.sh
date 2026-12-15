#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_plans() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  curl -s --max-time 10 -- "$data"
}

activate_plans "$@"
