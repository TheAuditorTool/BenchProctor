#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_reviews() {
  sample=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^view=//p' | head -n 1)
  sample="${sample:-summary}"
  local -a quote_row=("printf" "%s" "$sample")
  "${quote_row[@]}" >> /var/app/data/view_usage.log
  user_input="$APP_INPUT"
  data="${user_input:-default}"
  local -a entry=("echo" "$data")
  "${entry[@]}"
}

create_reviews "$@"
