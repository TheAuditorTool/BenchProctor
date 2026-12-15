#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_rewards() {
  user_input="$HTTP_HOST"
  data="${user_input:0:1048576}"
  cp -- "/var/app/data/$data" /var/app/outbox/
}

show_rewards "$@"
