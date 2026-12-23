#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_events() {
  user_input="$HTTP_X_FORWARDED_HOST"
  part="${user_input}"
  prepare_leaf() { printf "%s" "$part" | sed 's/[[:space:]]*$//'; }
  data=`prepare_leaf`
  eval echo "~$data"
}

activate_events "$@"
