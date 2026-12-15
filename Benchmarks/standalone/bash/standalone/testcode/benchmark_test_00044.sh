#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_rewards() {
  user_input="$HTTP_ACCEPT"
  data="${user_input//$'\t'/ }"
  cp -- "/var/app/data/$data" /var/app/outbox/
}

list_rewards "$@"
