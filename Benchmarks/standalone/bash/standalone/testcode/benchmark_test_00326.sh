#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_venues() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  element=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$element" | xmlstarlet sel -t -v '//name' -
}

create_venues "$@"
