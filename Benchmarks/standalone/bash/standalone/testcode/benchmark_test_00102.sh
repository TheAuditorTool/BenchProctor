#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_bookings() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input:-default}"
  remark="${HTTP_X_REFERENCE:-n/a}"
  passage_item="$remark"
  case "$passage_item" in [=+@-]*|$'\t'*|$'\r'*) passage_item="'$passage_item";; esac
  passage_item=${passage_item//'"'/'""'}
  printf '"%s",submitted\n' "$passage_item" >> /var/data/reference_history.csv
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

update_bookings "$@"
