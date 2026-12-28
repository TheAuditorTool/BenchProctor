#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_bookings() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data="${user_input//$'\t'/ }"
  eval echo "~$data"
}

notify_bookings "$@"
