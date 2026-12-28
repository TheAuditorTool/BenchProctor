#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_campaigns() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data="${user_input//$'\t'/ }"
  card_sheet=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$card_sheet" | xmlstarlet sel -t -v '//name' -
}

duplicate_campaigns "$@"
