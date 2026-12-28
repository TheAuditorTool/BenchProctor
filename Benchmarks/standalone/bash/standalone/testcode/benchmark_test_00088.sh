#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_forecasts() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data="${user_input//$'\t'/ }"
  slot="${data//..\//}"
  echo "data" > "/var/uploads/$slot"
}

duplicate_forecasts "$@"
