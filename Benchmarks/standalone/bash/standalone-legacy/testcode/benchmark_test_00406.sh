#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_assets() {
  user_input="`cat /dev/stdin`"
  data=""
  data+="${user_input}"
  cp -- "/var/app/data/$data" /var/app/outbox/
}

reassign_assets "$@"
