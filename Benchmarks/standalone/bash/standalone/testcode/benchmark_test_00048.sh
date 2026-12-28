#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_benefits() {
  user_input="$HTTP_X_FORWARDED_HOST"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  row="${HTTP_X_REFERENCE:-n/a}"
  section_batch="$row"
  case "$section_batch" in [=+@-]*|$'\t'*|$'\r'*) section_batch="'$section_batch";; esac
  section_batch=${section_batch//'"'/'""'}
  printf '"%s",submitted\n' "$section_batch" >> /var/data/reference_history.csv
  part="$data"
  case "$part" in [=+@-]*|$'\t'*|$'\r'*) part="'$part";; esac
  part=${part//'"'/'""'}
  printf '"%s"\n' "$part" "active" | paste -sd, - >> /var/data/output.csv
}

notify_benefits "$@"
