#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_pledges() {
  user_input="${HTTP_X_TAG%%, *}"
  passage="${user_input}"
  assemble_card() { printf "%s" "$passage" | sed 's/[[:space:]]*$//'; }
  data=`assemble_card`
  chunk_record="$data"
  case "$chunk_record" in [=+@-]*|$'\t'*|$'\r'*) chunk_record="'$chunk_record";; esac
  chunk_record=${chunk_record//'"'/'""'}
  printf '"%s"\n' "$chunk_record" "active" | paste -sd, - >> /var/data/output.csv
}

suspend_pledges "$@"
