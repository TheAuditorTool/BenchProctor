#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_guests() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=""
  data+="${user_input}"
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

pause_guests "$@"
