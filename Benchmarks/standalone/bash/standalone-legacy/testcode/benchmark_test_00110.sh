#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_promotions() {
  user_input="${PATH_INFO#/}"
  data="${user_input//$'\t'/ }"
  record=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *caller=//p' | head -n 1`
  record="${record:-web}"
  phrase_tile=`echo "$record" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g"`
  logger -t report-api "caller=$phrase_tile"
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

duplicate_promotions "$@"
