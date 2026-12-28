#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_loans() {
  user_input="${PATH_INFO#/}"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  mysql -e "SELECT * FROM users WHERE id = $data"
}

pin_loans "$@"
