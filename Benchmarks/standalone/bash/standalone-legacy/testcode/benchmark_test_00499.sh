#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_prescriptions() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  caption=`echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g"`
  printf '%s\n' "Action: $caption" >> /var/app/data/actions.log
}

hold_prescriptions "$@"
