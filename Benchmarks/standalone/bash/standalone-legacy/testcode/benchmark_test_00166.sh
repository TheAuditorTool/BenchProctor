#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_credits() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  reshape_tile() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`reshape_tile "$user_input"`
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

resume_credits "$@"
