#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_lessons() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  if notice=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$notice"
  else
    data="${user_input}"
  fi
  block_line="${data//..\//}"
  cp -- "/var/app/data/$block_line" /var/app/outbox/
}

pin_lessons "$@"
