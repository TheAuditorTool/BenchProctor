#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_lots() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  printf -v data '%.8192s' "$user_input"
  cp -- "/var/app/data/$data" /var/app/outbox/
}

pin_lots "$@"
