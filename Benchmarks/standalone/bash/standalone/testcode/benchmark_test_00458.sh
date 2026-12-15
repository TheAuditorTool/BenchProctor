#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_coupons() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:0:1048576}"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  cp -- "/var/app/data/$processed" /var/app/outbox/
}

notify_coupons "$@"
