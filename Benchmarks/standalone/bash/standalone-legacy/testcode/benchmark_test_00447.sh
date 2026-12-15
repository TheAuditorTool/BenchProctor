#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_ratings() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data="${user_input:0:1048576}"
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

confirm_ratings "$@"
