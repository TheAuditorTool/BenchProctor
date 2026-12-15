#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_warehouses() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data="${user_input//$'\t'/ }"
  echo -n "$data" | md5sum
}

finalize_warehouses "$@"
