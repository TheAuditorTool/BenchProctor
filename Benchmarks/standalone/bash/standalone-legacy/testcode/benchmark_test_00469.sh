#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_terms() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  for note in "$user_input" ""; do if [ -n "$note" ]; then data="$note"; break; fi; done
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

track_terms "$@"
