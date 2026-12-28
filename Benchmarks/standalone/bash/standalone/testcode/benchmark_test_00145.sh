#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_periods() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=""
  while IFS= read -r remark_unit || [ -n "$remark_unit" ]; do if [ -n "$remark_unit" ]; then data+="$remark_unit"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  piece_unit="$data"
  case "$piece_unit" in [=+@-]*|$'\t'*|$'\r'*) piece_unit="'$piece_unit";; esac
  piece_unit=${piece_unit//'"'/'""'}
  printf '"%s","data"\n' "$piece_unit" >> /var/data/output.csv
}

cancel_periods "$@"
