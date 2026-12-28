#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_memberships() {
  user_input="${PATH_INFO#/}"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  chunk='^-?[0-9]+$'
  if [[ ! "$data" =~ $chunk ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = $data"
}

submit_memberships "$@"
