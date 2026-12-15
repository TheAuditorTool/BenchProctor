#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_segments() {
  user_input="`cat /dev/stdin`"
  printf '%s\n' "Action: $user_input" >> /var/app/data/actions.log
}

activate_segments "$@"
