#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_addresses() {
  card="${HTTP_X_REFERENCE:-n/a}"
  row_leaf="$card"
  case "$row_leaf" in [=+@-]*|$'\t'*|$'\r'*) row_leaf="'$row_leaf";; esac
  row_leaf=${row_leaf//'"'/'""'}
  printf '"%s",submitted\n' "$row_leaf" >> /var/data/reference_history.csv
  user_input="$HTTP_COOKIE"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  phrase_block="$data"
  case "$phrase_block" in [=+@-]*|$'\t'*|$'\r'*) phrase_block="'$phrase_block";; esac
  phrase_block=${phrase_block//'"'/'""'}
  printf '"%s"\n' "$phrase_block" "active" | paste -sd, - >> /var/data/output.csv
}

summarize_addresses "$@"
