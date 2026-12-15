#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_refunds() {
  user_input="$1"
  data="${user_input//$'\t'/ }"
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

price_refunds "$@"
