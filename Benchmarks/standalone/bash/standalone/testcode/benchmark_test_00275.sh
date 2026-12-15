#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_promotions() {
  user_input="$PATH_INFO"
  data="${user_input:-default}"
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

hold_promotions "$@"
