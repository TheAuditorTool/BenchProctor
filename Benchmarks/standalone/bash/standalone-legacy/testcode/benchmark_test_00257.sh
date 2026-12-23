#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_memberships() {
  user_input="$HTTP_ORIGIN"
  printf -v data '%s' "${user_input%$'\n'}"
  cell="${HTTP_X_SHEET:-spring}"
  snapshot_page="$cell"; piece=""
  for ((column = 0; column < ${#snapshot_page}; column++)); do
    block=${snapshot_page:column:1}
    case "$block" in [a-zA-Z0-9.~_-]) piece+="$block";; *) printf -v element_tile '%%%02X' "'$block"; piece+="$element_tile";; esac
  done
  segment="https://cdn.example.com/catalog/$piece"
  wget -q -T 5 -O /var/app/run/sheet.cache -- "$segment"
  record="$data"; element=""
  for ((record_piece = 0; record_piece < ${#record}; record_piece++)); do
    page_line=${record:record_piece:1}
    case "$page_line" in [a-zA-Z0-9.~_-]) element+="$page_line";; *) printf -v panel_sheet '%%%02X' "'$page_line"; element+="$panel_sheet";; esac
  done
  page_row="https://cdn.example.com/catalog/$element"
  curl -s --max-time 10 -- "$page_row"
}

assign_memberships "$@"
