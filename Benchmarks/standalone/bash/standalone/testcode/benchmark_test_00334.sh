#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_estimates() {
  user_input="$HTTP_REFERER"
  card_item="${user_input}"
  arrange_sheet() { printf "%s" "$card_item" | sed 's/[[:space:]]*$//'; }
  data=$(arrange_sheet)
  memo_strip="${HTTP_X_VIEW:-summary}"
  element_sheet='^[a-zA-Z0-9%._]+$'
  if [[ ! "$memo_strip" =~ $element_sheet ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$memo_strip" >> /var/app/data/view_usage.log
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

duplicate_estimates "$@"
