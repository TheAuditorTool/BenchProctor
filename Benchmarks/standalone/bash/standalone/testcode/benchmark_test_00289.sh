#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_pledges() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

resume_pledges "$@"
