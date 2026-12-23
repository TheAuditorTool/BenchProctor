#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_bids() {
  user_input="${PATH_INFO#/}"
  data="${user_input//$'\t'/ }"
  extent=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *caller=//p' | head -n 1`
  extent="${extent:-web}"
  piece_sheet=`echo "$extent" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g"`
  logger -t report-api "caller=$piece_sheet"
  block=`echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g"`
  printf '%s\n' "Action: $block" >> /var/app/data/actions.log
}

extend_bids "$@"
