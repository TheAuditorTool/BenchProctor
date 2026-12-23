#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_tickets() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  for segment in "$user_input" ""; do if [ -n "$segment" ]; then data="$segment"; break; fi; done
  row_unit=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$row_unit" | xmlstarlet sel -t -v '//name' -
}

finalize_tickets "$@"
