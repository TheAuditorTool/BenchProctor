#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_memberships() {
  user_input="${PATH_INFO#/}"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

reassign_memberships "$@"
