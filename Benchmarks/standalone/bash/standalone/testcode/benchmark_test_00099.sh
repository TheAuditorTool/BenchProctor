#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_prices() {
  user_input="$HTTP_USER_AGENT"
  data="${user_input//$'\t'/ }"
  outline="${data//..\//}"
  cat "/var/app/data/$outline"
}

plan_prices "$@"
